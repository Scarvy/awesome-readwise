import unittest

from update_stars import add_badges

BADGE = "![Stars](https://img.shields.io/github/stars/owner/tool?style=social)"


class AddBadgesTest(unittest.TestCase):
    def test_adds_badge_after_repo_link(self):
        text = "- [tool](https://github.com/owner/tool) *(Reader)* - Does things."
        self.assertEqual(
            add_badges(text),
            (
                f"- [tool](https://github.com/owner/tool) {BADGE} *(Reader)* - Does things.",
                1,
            ),
        )

    def test_leaves_existing_badge_alone(self):
        text = f"- [tool](https://github.com/owner/tool) {BADGE} - Does things."
        self.assertEqual(add_badges(text), (text, 0))

    def test_skips_links_into_subfolders(self):
        text = "- [ext](https://github.com/raycast/extensions/tree/main/extensions/readwise) - Extension."
        self.assertEqual(add_badges(text), (text, 0))

    def test_allows_dots_in_repo_names(self):
        _, added = add_badges(
            "- [lb](https://github.com/owner/Reade.lbaction) - Action."
        )
        self.assertEqual(added, 1)


if __name__ == "__main__":
    unittest.main()
