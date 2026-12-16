Load 'examples/examples.rb' into SketchUp

# Example 1

* Press Foo
* Verify an allert says Foo was called

* Press Bar
* Verify nothing happens
* Open Dev Tools
* Verify warning "Missing SU callback 'bar'."

* Hold Alt
* Verify letters are underlined
  * F for Foo
  * B for Bar
  * Z for Baz
  * T for Text
  * O for Other Text
  * A for textarea
  * R for Other textarea
  * C for Checkbox 1
  * X for Checkbox 2
* Press Alt and each of these letters
  * Verify buttons are invoked, fields focused and checkboxes toggled
* Also press Alt+Q
* Verify field labeled "label" is focused
* Open Dev Tools
* Verify warning "No access key 'q' found in label text"

* Verify Esc shows alert "The cancel callback was called"
* Verify Enter (with no selected element) shows alert "The ok callback was called"

* Verify Enter when a button is selected invokes it
* Verify Enter with a textarea selected makes a line break
* Verify Enter with a text input selected shows alert "The ok callback was called"

# Example 2 - Style

* Verify it looks okay

# Example 3 - Tabs

* Click tabs
* Verify text content below changes

* Press Ctrl+Tab
* Verify tabs cycle (left to right)

* Press Ctrl+Shift+Tab
* Verify tabs cycle (right to left)

# Example 4 - Commit Order

* On windows, verify button order:
  * Ok, Cancel
  * Previous, Next, Cancel
* On Mac, verify button order:
  * Cancel, Ok
  * Cancel, Previous, Next