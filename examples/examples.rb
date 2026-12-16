@dlg = UI::HtmlDialog.new(dialog_title: "Example 1 - Controls", width: 500, height: 300, top: 100, left: 200)
@dlg.set_file("#{__dir__}/controls.html")
@dlg.show

@dlg_style = UI::HtmlDialog.new(dialog_title: "Example 2 - Style", width: 500, height: 300, top: 150, left: 250)
@dlg_style.set_file("#{__dir__}/style.html")
@dlg_style.show

@dlg_tabs = UI::HtmlDialog.new(dialog_title: "Example 3 - Tabs", width: 500, height: 300, top: 200, left: 300)
@dlg_tabs.set_file("#{__dir__}/tabs (styled).html")
@dlg_tabs.show

@dlg_commit_order = UI::HtmlDialog.new(dialog_title: "Example 4 - Commit Order", width: 500, height: 300, top: 250, left: 350)
@dlg_commit_order.set_file("#{__dir__}/commit-order.html")
@dlg_commit_order.show

