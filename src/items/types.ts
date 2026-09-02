import type { JSX } from 'react'

type BaseItem<T extends string> = {
  name: string
  actionType: T
  alias?: string
}

// Functions
export type FunctionAction = () => Promise<void>
export type FunctionItem = BaseItem<'Fire and forget'> & {
  action: FunctionAction
}

// UI
export type ReactAction = () => JSX.Element
export type ReactItem = BaseItem<'Show UI'> & {
  action: ReactAction
}

// Chrome profiles
// Either a Chrome profile directory name, or an object so a profile can also
// be opened in an incognito window.
export type ChromeProfile =
  | string
  | {
      profile?: string
      incognito?: boolean
    }

// Bookmarks
export type BookmarkInfo = {
  browser?: string
  profile?: ChromeProfile
  url: string
}
export type BookmarkAction = BookmarkInfo
export type BookmarkItem = BaseItem<'Open URL'> & {
  action: BookmarkAction
}

export type Item = FunctionItem | ReactItem | BookmarkItem
