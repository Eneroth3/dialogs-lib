/*
 * Initialize library functionality for document.
 * Call this function once the DOM is loaded.
 * @param {Object} [options={}]
 * @param {Boolean} [options.initAccessKeys=true]
 * @param {Boolean} [options.assignCallbacks=true]
 * @param {Boolean} [options.assignShortcuts=true]
 */
function dlgInitControls( options ) {
  "use strict";

  /*
   * Get the node being the label of a control.
   * If there isn't a specific label element, return element itself.
   * @param {HTMLElement} control
   * @return {HTMLElement}
   */
  function labelNode(control) {
    var label = document.querySelector("label[for='"+control.id+"']");
    if (label) return label;

    label = control.closest('label');
    if (label) return label;

    var labels = control.labels;
    if (labels.length < 0) return labels[0];

    return control;
  }

  /*
   * "Activate" a control.
   * Focus text elements, simulate click on other elements.
   * @param {HTMLElement} control
   */
  function activateControl(control) {
    switch(control.tagName) {
      case 'INPUT':
      case 'TEXTAREA':
        control.focus();
        if (control.getAttribute('type') == 'checkbox') control.click();
        break;
      default:
        // When element is triggered using shortcut/access key it should remain
        // focused afterwards.
        control.focus();
        control.click();
    }
  }

  /*
   * Find substring of text node and wrap in another node.
   * @param {textNode} textNode
   * @param {regExp} regex - A regular expression matching exactly 3 groups,
   *   text before wrap, text to wrap and text after wrap.
   * @param {node} wrapNode - A newly cerated node, not yet attached to a parent.
   * @return {Boolean} - Whether regex matched text node's content.
   */
  function wrapText(textNode, regex, wrapNode) {
    var matches = textNode.nodeValue.match(regex);
    if (!matches) return false;

    textNode.nodeValue = matches[1];
    wrapNode.appendChild(document.createTextNode(matches[2]));
    textNode.parentNode.insertBefore(wrapNode, textNode.nextSibling);
    var suffixNode = document.createTextNode(matches[3]);
    textNode.parentNode.insertBefore(suffixNode, wrapNode.nextSibling);

    return true;
  }

  /*
   * Find control's access key in its label and wrap it in stylable element.
   * Warn if access key couldn't be found in label.
   * @param {HTMLElement} control
   */
  function initAccessKey(control) {
    var accessKey = control.dataset.accessKey;
    var label = labelNode(control);
    var childNodes = label.childNodes;

    var match = false;
    for (var i=0, l=childNodes.length; i < l; i++) {
      var childNode = childNodes[i];
      if (childNode.nodeType != Node.TEXT_NODE) continue

      var akNode = document.createElement('span');
      akNode.className = 'dlg-access-key';
      if (wrapText(
          childNode,
          RegExp('^([^'+accessKey+']*)('+accessKey+')(.*)', 'i'),
          akNode
        )
      ) {
        match = true
        break;
      }
    }
    if (!match)
      console.warn('No access key \''+accessKey+'\' found in label text')
  }

  /*
   * Initialize all access keys in document.
   */
  function initAccessKeys() {
    document.querySelectorAll('[data-access-key]').forEach(function(e) {
      initAccessKey(e);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key != 'Alt') return;
      document.body.classList.add('alt-down');
      event.preventDefault();
    });

    document.addEventListener('keyup', (event) => {
      if (event.key != 'Alt') return;
      document.body.classList.remove('alt-down');
      event.preventDefault();
    });

    // TODO: Stop super annoying bing sound on Alt keydown in HtmlDialog.
    document.addEventListener('keydown', (event) => {
      if (!event.altKey) return;
      var control = document.querySelector('[data-access-key="'+CSS.escape(event.key)+'"]');
      if (!control) return;

      activateControl(control);
      event.preventDefault();
    });
  }

  /*
   * Assign callbacks to elements with dlg-callback-* class.
   * Warn if callback method is missing.
   */
  function assignCallbacks() {
    const elements = document.getElementsByTagName('*');
    for (let i=0, l=elements.length; i < l; i++) {
      let element = elements[i];

      // If an onclick attribute is already defined for the element,
      // don't attach a new one.
      // This is the case when the developer wants to call their custom
      // callback, that e.g. sends some form data too.
      // REVIEW: Should perhaps also detect event listeners here?
      if (element.getAttribute('onclick')) continue;

      let matches = element.className.match(/dlg-callback-(\S+)/)
      if (!matches) continue;

      let action = matches[1];
      let func = sketchup[action];
      if (typeof func === 'function') {
        console.log('Assign SU callback \''+action+'\' to control \''+element+'\'.')
        // TODO: Maybe send hash of data in all named fields? If so, document
        // how to get vars into fields in the first palce.
        element.addEventListener('click', func);
      } else {
        console.warn('Missing SU callback \''+action+'\'.');
      }
    }
  }

  /*
   * Assign shortcuts to document.
   */
  function assignShortcuts() {
    document.addEventListener('keydown', (event) => {
      switch (event.key) {
        case 'Enter':
          // For following focused elements Enter should not be used as
          // shortcut for "submitting" the dialog.
          var active = document.activeElement;
          if (active.tagName == 'BUTTON') return;
          if (active.tagName == 'A') return;
          if (active.tagName == 'TEXTAREA') return;
          if (active.tagName == 'INPUT' && active.type == 'checkbox') return;
          if (active.tagName == 'INPUT' && active.type == 'radio') return;
          // Enter is only be used as shortcut for the control that is
          // explicitly the default action. It's up to the extensiond eveloper
          // to add this to Ok, Yes and Close for each individual dialog.
          var control = document.querySelector('.dlg-default-action');
          if (control) activateControl(control);
          break;
        case 'Escape':
          var control = document.querySelector('.dlg-callback-cancel');
          control = control || document.querySelector('.dlg-callback-no');
          control = control || document.querySelector('.dlg-callback-ok'); // TODO: Esc should NEVER be the affirmative option
          control = control || document.querySelector('.dlg-callback-close');
          if (control) activateControl(control);
          break;
        case 'F1':
          var control = document.querySelector('.dlg-callback-help');
          if (control) activateControl(control);
          break;
        default:
          return;
      }
      event.preventDefault();
    });
  }

  function initControls(options = {}) {
    if (!options.hasOwnProperty('initAccessKeys') || options['initAccessKeys']) {
      initAccessKeys();
    }
    if (!options.hasOwnProperty('assignCallbacks') || options['assignCallbacks']) {
      assignCallbacks();
    }
    if (!options.hasOwnProperty('assignShortcuts') || options['assignShortcuts']) {
      assignShortcuts();
    }

    var defaults = document.getElementsByClassName('dlg-default-action');
    if (defaults.length > 0) defaults[0].focus();
  }

  initControls(options);

}
