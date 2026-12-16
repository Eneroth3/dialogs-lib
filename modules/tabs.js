/*
 * Initialize tab functionality for document.
 * Call this function once the DOM is loaded.
 *
 * @callback onSwitch
 * @param {number} newIndex
 * @param {number} oldIndex
 *
 * @param {Object} [options={}]
 * @param {HTMLElement} [options.tabElement]
 * @param {HTMLElement} [options.tabContentElement]
 * @param {number} [options.startIndex=0]
 * @param {onSwitch} [options.onSwitch]
 * @param {Boolean} [options.initShortcuts=true]
 */
function dlgInitTabInterface( options ) {
  'use strict';

  var currentIndex = options['startIndex'] || 0
  var tabs         = options['tabElement'].children;
  var tabsContents = options['tabContentElement'].children;
  var callback     = options['onSwitch'];
  var shortcuts    = !(options['initShortcuts'] === false);

  // Low level tab viewing
  function viewTab(index) {
    Array.from(tabs).forEach((tab, i) => {
      index == i ? tab.classList.add('dlg-tab-selected') : tab.classList.remove('dlg-tab-selected')
    });
    Array.from(tabsContents).forEach((tabsContent, i) => {
      index == i ? tabsContent.classList.add('dlg-tab-content-selected') : tabsContent.classList.remove('dlg-tab-content-selected')
    });
  }
  viewTab(currentIndex);

  // High level tab switching.
  function switchTab(index) {
    if (callback) callback(index, currentIndex);
    viewTab(index)
    currentIndex = index;
  }

   Array.from(tabs).forEach((tab, index) => {
    let i = index;
    tab.addEventListener('click', ()=> { switchTab(i); });
  });

  if (shortcuts) {
    document.addEventListener('keydown', (event) => {
      if (event.key != 'Tab') return;
      if (!event.ctrlKey) return;
      var index = currentIndex + (event.shiftKey ? -1 : 1);
      index = ((index % tabs.length) + tabs.length) % tabs.length;
      switchTab(index);
      event.preventDefault();
      return false;
    });
  }

  // TODO: return some sort of handler that (some) of these methods can be called upon?
}
