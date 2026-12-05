/* Entry point: draw the comic, then upgrade the characters with an avatar library.
   Swap the style here: AdventurerStyle (current), OpenPeepsStyle, AvataaarsStyle.
   Which book: SHOW_APOLOGY (js/story/apology.js) shows the apology book instead of the story.
   The story's pages are only hidden, not deleted: set SHOW_APOLOGY = false to bring them back. */
{
  const BOOK = SHOW_APOLOGY ? APOLOGY : STORY;
  document.title = BOOK.title;
  const style = new AdventurerStyle();
  const avatars = new AvatarLibrary(style);
  // from Gab's room both books can be opened: the apology book (home) and the story
  const library = SHOW_APOLOGY ? { story: STORY } : {};
  const book = new ComicBook(BOOK, document.getElementById('comic'), { credit: style.credit, avatars, library });
  book.render();
  avatars.upgrade(document);
}
