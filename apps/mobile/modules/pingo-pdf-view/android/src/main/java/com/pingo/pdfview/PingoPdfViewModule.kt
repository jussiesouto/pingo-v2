package com.pingo.pdfview

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** A PDF drawn with the system PdfRenderer; Android's WebView cannot show one. */
class PingoPdfViewModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("PingoPdfView")

    View(PingoPdfView::class) {
      Events("onLoadError")
      Prop("uri") { view: PingoPdfView, uri: String -> view.load(uri) }
      OnViewDestroys { view: PingoPdfView -> view.release() }
    }
  }
}
