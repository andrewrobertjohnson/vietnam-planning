"""Smoke test the offline site with local Chrome or Chromium."""

from html.parser import HTMLParser
from pathlib import Path
from shutil import which
from subprocess import check_output
from tempfile import TemporaryDirectory


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}
        self.images = []
        self.field = None
        self.prices = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.field = attrs.get("id")
        if tag == "img":
            assert attrs.get("alt")
            self.images.append(attrs["src"])
        if tag == "b" and not self.field:
            self.field = "price"

    def handle_endtag(self, tag):
        self.field = None

    def handle_data(self, data):
        if self.field == "price":
            self.prices.append(data)
        elif self.field:
            self.fields[self.field] = data


if __name__ == "__main__":
    root = Path(__file__).resolve().parent
    chrome = (
        which("chromium")
        or which("google-chrome")
        or "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    )
    with TemporaryDirectory() as profile:
        dom = check_output(
            [
                chrome,
                "--headless",
                "--disable-gpu",
                "--no-first-run",
                f"--user-data-dir={profile}",
                "--dump-dom",
                (root / "index.html").as_uri(),
            ],
            text=True,
        )
    page = Page()
    page.feed(dom)
    assert page.fields["total"] == page.fields["ledger-total"] == "£1,082.25"
    assert page.fields["nights"] == page.fields["ledger-nights"] == "17"
    assert page.fields["flight-price"] == "£387"
    assert page.prices == [
        "£39.75",
        "£35",
        "£89",
        "£40",
        "£30",
        "£275",
        "£88.75",
        "£58",
        "£39.75",
    ]
    assert len(page.images) == 17 and all((root / src).is_file() for src in page.images)
    print("Offline itinerary, prices, night counts and local photo paths passed.")
