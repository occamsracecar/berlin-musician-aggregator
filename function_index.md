# Function Index

## Frontend (`src/`)

| File | Symbol | Description |
|------|--------|-------------|
| `src/app/page.tsx` | `fetchEntries()` | Fetches paginated entries with search, filters, and sort |
| `src/app/page.tsx` | `formatResultRange()` | Formats the visible listing range summary |
| `src/app/page.tsx` | `Home()` | Server page rendering filters and listing grid |
| `src/app/submit/page.tsx` | `SubmitPage()` | Community listing submission page with first-listing profile prompt |
| `src/app/login/page.tsx` | `LoginPage()` | Email and Google sign-in / sign-up |
| `src/app/auth/callback/route.ts` | `GET` | OAuth and email confirmation callback |
| `src/app/actions/submit-listing.ts` | `submitListing()` | Inserts community listing for authenticated user |
| `src/app/actions/update-listing.ts` | `updateListing()` | Updates the signed-in user's community listing |
| `src/app/actions/delete-listing.ts` | `deleteListing()` | Deletes the signed-in user's community listing |
| `src/app/actions/delete-account.ts` | `deleteAccount()` | Permanently deletes user, listings, and avatar |
| `src/components/DeleteAccountSection.tsx` | `DeleteAccountSection()` | Profile danger-zone account deletion form |
| `src/lib/listing-form.ts` | `parseListingFormData()` | Shared validation for create/edit listing forms |
| `src/components/ListingFormFields.tsx` | `ListingFormFields()` | Shared listing form fields |
| `src/components/UserListingsSection.tsx` | `UserListingsSection()` | Profile section listing user's posts |
| `src/components/UserListingEditor.tsx` | `UserListingEditor()` | Single listing row with inline edit |
| `src/app/actions/send-listing-message.ts` | `sendListingMessage()` | Saves message and emails owner via profile contact_email |
| `src/lib/supabase/client.ts` | `createSupabaseClient()` | Creates Supabase client for anonymous reads |
| `src/lib/supabase/server.ts` | `createSupabaseServerClient()` | Cookie-based Supabase client for server/actions |
| `src/lib/supabase/browser.ts` | `createSupabaseBrowserClient()` | Browser Supabase client for auth UI |
| `src/lib/supabase/admin.ts` | `createSupabaseAdminClient()` | Service-role client for account deletion |
| `src/lib/email.ts` | `sendListingMessageEmail()` | Emails listing owner with site context, Reply-To, and reply mailto button |
| `src/lib/email.ts` | `sendListingMessageConfirmationEmail()` | Sends sender a copy of their message |
| `src/lib/email.ts` | `isEmailConfigured()` | Whether RESEND_API_KEY is set |
| `src/lib/email.ts` | `sendListingMessageConfirmationEmail()` | Sends sender a copy of their message |
| `src/lib/email.ts` | `isEmailConfigured()` | Whether RESEND_API_KEY is set |
| `src/lib/site-url.ts` | `PRODUCTION_CANONICAL_ORIGIN` | Hardcoded production domain (`berlinbandhub.de`) |
| `src/lib/site-url.ts` | `getCanonicalSiteOrigin()` | Production origin from env or hardcoded fallback |
| `src/lib/site-url.ts` | `buildCanonicalRedirectUrl()` | Canonical redirect; fixes OAuth `?code=` on `/` |
| `src/lib/site-url.ts` | `getAuthRedirectOrigin()` | Auth callback redirect target (custom domain) |
| `src/lib/site-url.ts` | `hostsMatchSiteDomain()` | Compares hosts ignoring www prefix |
| `src/lib/site-url.ts` | `shouldRedirectToCanonicalHost()` | Redirect only `*.vercel.app`, not www ↔ apex |
| `src/lib/site-url.ts` | `buildOAuthCallbackRecoveryUrl()` | Fixes Supabase OAuth landing on `/` with `?code=` |
| `src/lib/site-url.ts` | `getSiteOrigin()` | Public site origin for email links |
| `src/lib/sitemap-urls.ts` | `getSitemapEntries()` | Sitemap URLs for genre hub, parents, and subgenres |
| `src/app/robots.ts` | `robots()` | robots.txt generation |
| `src/app/sitemap.ts` | `sitemap()` | XML sitemap for crawlers |
| `src/lib/profile-email.ts` | `parseContactEmail()` | Validates profile contact email |
| `src/lib/listings.ts` | `isCommunityListing()` | Community board listing with author |
| `src/lib/listings.ts` | `canReceiveListingMessages()` | Whether listing supports email contact |
| `src/lib/listings.ts` | `isUserSubmittedListing()` | Whether listing has a `created_by` author |
| `src/lib/listings.ts` | `countUserCommunityListings()` | Counts a user's community listings, or null on error |
| `src/lib/first-listing-setup.ts` | `isFirstListingProfileSeen()` | Whether the first-listing profile cookie is set |
| `src/lib/first-listing-setup.ts` | `isFirstListingProfileSetup()` | Whether profile was opened from the first-listing prompt |
| `src/lib/first-listing-setup.ts` | `shouldPromptFirstListingProfileSetup()` | Whether to show the one-time first-listing profile prompt |
| `src/app/actions/mark-first-listing-profile-seen.ts` | `markFirstListingProfileSeen()` | Stores skip/seen cookie for the first-listing profile prompt |
| `src/components/FirstListingProfileDialog.tsx` | `FirstListingProfileDialog()` | Skippable modal before a user's first community listing |
| `src/components/FirstListingProfileBanner.tsx` | `FirstListingProfileBanner()` | Profile callout with continue link after the first-listing prompt |
| `src/components/ListingDeepLink.tsx` | `ListingDeepLink()` | Opens detail modal from `?listing=` URL |
| `src/components/ProfileMessagesSection.tsx` | `ProfileMessagesSection()` | Inbox of messages on user's listings |
| `src/components/ProfileMessagesSection.tsx` | `buildProfileListingMessages()` | Joins messages with titles and senders |
| `middleware.ts` | `middleware()` | Session refresh; protects `/submit` |
| `src/components/AuthForm.tsx` | `AuthForm()` | Email/password and Google auth form; optional signup mode |
| `src/components/NavAuth.tsx` | `NavAuth()` | Sign in / sign out in nav |
| `src/components/ContactListingDialog.tsx` | `ContactListingDialog()` | Message modal for listing authors |
| `src/components/ListingContactActions.tsx` | `ListingContactActions()` | Send message and outbound links |
| `src/app/profile/page.tsx` | `ProfilePage()` | User profile settings page |
| `src/app/actions/update-profile.ts` | `updateProfile()` | Saves profile and social URLs |
| `src/lib/profiles.ts` | `attachAuthorProfiles()` | Joins author profiles onto listings |
| `src/lib/profile-urls.ts` | `validateSocialUrl()` | Validates music platform URLs |
| `src/components/ProfileForm.tsx` | `ProfileForm()` | Profile edit form; optional continue-to-submit after first-listing prompt |
| `src/components/ProfileAvatarUpload.tsx` | `ProfileAvatarUpload()` | Drag-and-drop avatar upload |
| `src/components/ProfileSocialIcons.tsx` | `ProfileSocialIcons()` | Platform icon links on listings |
| `src/components/ProfileAuthorStrip.tsx` | `ProfileAuthorStrip()` | Avatar + social row on listing cards |
| `src/lib/classify.ts` | `parseSubmittedGenres()` | Validates genre tags from submit form |
| `src/lib/classify.ts` | `mergeListingGenres()` | Merges selected and auto-detected genre tags |
| `src/lib/classify.ts` | `detectGenres()` | Tags genres from listing text on submit |
| `src/lib/genre-pages.ts` | `getAllParentGenres()` | Parent genre SEO page definitions |
| `src/lib/genre-pages.ts` | `getParentGenreBySlug()` | Resolves parent genre by URL slug |
| `src/lib/genre-pages.ts` | `getParentGenrePath()` | Canonical path for a parent genre page |
| `src/lib/genre-match.ts` | `normalizeSubgenreSlug()` | Avoids duplicate parent/sub URL segments |
| `src/lib/genre-match.ts` | `compactSearchBlobText()` | Compacts text for search_blob keyword matching |
| `src/lib/genre-subgenres.ts` | `getAllSubgenres()` | All subgenre SEO page definitions |
| `src/lib/genre-subgenres.ts` | `getSubgenresForParent()` | Subgenre pages under one parent |
| `src/lib/genre-subgenres.ts` | `getSubgenreBySlug()` | Resolves subgenre by parent + sub URL slugs |
| `src/lib/genre-listings.ts` | `fetchGenreEntries()` | Paginated entries for a parent genre tag |
| `src/lib/genre-listings.ts` | `fetchParentGenreCounts()` | Listing counts for all parent genres |
| `src/lib/genre-listings.ts` | `buildGenrePageHref()` | Paginated URL for parent or subgenre pages |
| `src/lib/genre-listings.ts` | `fetchSubgenreEntries()` | Paginated entries for parent tag + keywords |
| `src/lib/genre-listings.ts` | `fetchSubgenreCountsForParent()` | Listing counts for subgenres on a parent page |
| `src/lib/genre-listings.ts` | `buildSubgenreSearchFilter()` | PostgREST OR filter for subgenre keywords |
| `src/components/GenrePagination.tsx` | `GenrePagination()` | Previous/next links on genre pages |
| `src/components/GenreSeoParagraph.tsx` | `GenreSeoParagraph()` | Bottom SEO text block on genre category pages |
| `src/components/GenreSubgenreNav.tsx` | `GenreSubgenreNav()` | Subgenre pill links on parent genre pages |
| `src/app/genres/page.tsx` | `GenresHubPage()` | Hub linking to all parent genre pages |
| `src/app/genre/[parent]/page.tsx` | `GenrePage()` | Parent genre category page with listings |
| `src/app/genre/[parent]/[subgenre]/page.tsx` | `SubgenrePage()` | Subgenre category page with listings |
| `src/lib/search.ts` | `parseSearchTokens()` | Normalizes query words for order-free search |
| `src/lib/search.ts` | `buildSearchOrFilter()` | PostgREST OR filter for compact phrase or all words in any order |
| `src/lib/constants.ts` | `getBoardLabel()` | Maps board slug to friendly label |
| `src/lib/constants.ts` | `getBoardFaviconHost()` | Hostname for board favicon lookup |
| `src/lib/constants.ts` | `getBoardFaviconUrl()` | Same-origin path for a locally hosted board icon |
| `src/components/BoardTag.tsx` | `BoardTag()` | Board pill with favicon and label |
| `src/components/BoardTag.tsx` | `CommunityBoardIcon()` | Inline icon for community listings |
| `src/lib/constants.ts` | `getListingTypeLabel()` | Maps listing type to friendly label |
| `src/lib/constants.ts` | `parseListingPage()` | Parses a 1-based page number from URL params |
| `src/lib/constants.ts` | `getTimeFilterStart()` | Returns earliest date for a time filter |
| `src/lib/constants.ts` | `isRecentListing()` | Returns whether a listing is newer than one week |
| `src/components/ListingNewBadge.tsx` | `ListingNewBadge()` | Shiny badge for listings from the last 7 days |
| `src/components/ListingPagination.tsx` | `ListingPagination()` | Previous/next page navigation for browse results |
| `src/components/SiteLogo.tsx` | `SiteLogo()` | Site logo in nav and auth (`public/logo.png`) |
| `src/components/SiteFooter.tsx` | `SiteFooter()` | Site-wide footer with parent genre and legal page links |
| `src/components/LegalNoticeLinks.tsx` | `LegalNoticeLinks()` | Datenschutz and terms links at signup and submit |
| `src/components/LegalPageShell.tsx` | `LegalPageShell()` | Shared layout for legal pages (nav without search/filters) |
| `src/components/LegalSection.tsx` | `LegalSection()` | Section heading block on legal pages |
| `src/components/FaqItem.tsx` | `FaqItem()` | Single FAQ question-and-answer block |
| `src/app/faq/page.tsx` | `FaqPage()` | Frequently asked questions page |
| `src/app/impressum/page.tsx` | `ImpressumPage()` | Impressum with operator name and email (no postal address) |
| `src/app/datenschutz/page.tsx` | `PrivacyPage()` | Privacy policy (GDPR) page |
| `src/app/nutzungsbedingungen/page.tsx` | `TermsPage()` | Terms of use page |
| `src/lib/legal-config.ts` | `getLegalContactEmail()` | Public legal contact email (env override) |
| `src/lib/legal-config.ts` | `LEGAL_OPERATOR_NAME` | Natural-person operator name for legal pages |
| `src/lib/legal-config.ts` | `LEGAL_CONTACT_EMAIL` | Default public legal inbox |
| `src/lib/legal-config.ts` | `LEGAL_PRIVACY_STAND` | Datenschutz “Stand” month |
| `src/lib/legal-config.ts` | `LEGAL_SERVICE_NAME` | Site name on legal pages |
| `src/lib/legal-config.ts` | `LEGAL_PAGE_LINKS` | Footer links to FAQ and legal routes |
| `src/lib/site-branding.ts` | `SITE_NAME` | Public site name (Berlin Bandhub) |
| `src/lib/site-branding.ts` | `SITE_LOGO_ALT` | Alt text for site logo |
| `src/components/AuthPageBrand.tsx` | `AuthPageBrand()` | Logo and heading on login page |
| `src/components/AppNav.tsx` | `AppNav()` | Top nav tabs; sticky search/filters by default (opt-out for legal/login) |
| `src/hooks/use-listing-filters.ts` | `useListingFilters()` | Syncs browse filters with URL search params |
| `src/components/BrowseNavControls.tsx` | `BrowseNavControls()` | Nav search bar and filters dropdown |
| `src/components/SubmitListingForm.tsx` | `SubmitListingForm()` | Client form for posting community listings |
| `src/components/SubmitListingForm.tsx` | `SubmitAuthLinks()` | Sign-in and register links back to /submit |
| `src/components/ListingCard.tsx` | `ListingCard()` | Renders listing card with preview, Details modal, and outbound link |
| `src/components/ListingDetailDialog.tsx` | `ListingDetailDialog()` | Modal showing full listing description and metadata |
| `src/types/entry.ts` | `Entry` | TypeScript type for database rows |

## Scraper (`scripts/`)

| File | Symbol | Description |
|------|--------|-------------|
| `scripts/scrape-backstage.sh` | `already_ran_today()` | Whether Backstage scrape succeeded today (daily guard) |
| `scripts/scrape-backstage.sh` | `mark_ran_today()` | Records successful Backstage scrape date |
| `scripts/scrape-backstage.sh` | — | Backstage incremental scrape wrapper (unlock + manual) |
| `scripts/backstage-unlock-watcher.swift` | `runScrapeWrapper()` | Spawns scrape on macOS screen unlock |
| `scripts/backstage-unlock-watcher.swift` | `main()` | LaunchAgent entry: listens for unlock notifications |
| `scripts/install-backstage-launch-agent.sh` | `compile_watcher()` | Builds Swift unlock watcher binary |
| `scripts/install-backstage-launch-agent.sh` | `install_agent()` | macOS LaunchAgent: unlock watcher (KeepAlive) |
| `scripts/install-backstage-launch-agent.sh` | `show_status()` | Watcher load state, last success date, log tail |
| `scripts/scrape.js` | `runScrape()` | Main entry: runs all board scrapers and upserts |
| `scripts/lib/page-utils.js` | `dismissConsentDialogs()` | Closes cookie banners before scraping |
| `scripts/lib/page-utils.js` | `blockHeavyAssets()` | Skips images/fonts on CI for faster loads |
| `scripts/lib/page-utils.js` | `isBotChallengePage()` | Detects Cloudflare interstitial pages |
| `scripts/lib/listing-dedupe.js` | `listingContentKey()` | Board + normalized body fingerprint for duplicate ads |
| `scripts/lib/listing-dedupe.js` | `preferEntry()` | Chooses which duplicate listing URL to keep |
| `scripts/lib/listing-dedupe.js` | `dedupeEntriesByContent()` | Collapses scraped rows that share a listing body |
| `scripts/lib/listing-dedupe.js` | `rejectKnownContentDuplicates()` | Drops new URLs whose body is already stored |
| `scripts/dedupe-entries.js` | `dedupeStoredEntries()` | Deletes duplicate scraped listings, keeping one URL per body |
| `scripts/lib/scrape-context.js` | `loadKnownUrlsByBoard()` | Loads existing URLs per board for incremental scrapes |
| `scripts/lib/scrape-context.js` | `loadKnownContentKeys()` | Loads stored listing-body fingerprints |
| `scripts/scrape.js` | `scrapeBoard()` | Runs one board scraper; logs errors without stopping others |
| `scripts/lib/supabase.js` | `createScraperSupabaseClient()` | Admin Supabase client for scraper |
| `scripts/lib/supabase.js` | `upsertEntries()` | Batched upserts on `original_url` conflict |
| `scripts/lib/classify.js` | `detectGenres()` | Tags genres from listing text |
| `scripts/lib/classify.js` | `scoreListingType()` | Weighted band vs musician signal scoring |
| `scripts/lib/classify.js` | `detectListingType()` | Infers listing type from title and description |
| `scripts/lib/date-utils.js` | `extractPublicationDateFromText()` | Parses dates embedded in Backstage feedhide text |
| `scripts/lib/date-utils.js` | `parseBandmixActivityDate()` | Maps Bandmix “Aktiv …” labels to estimated last-active dates |
| `scripts/lib/classify.js` | `classifyEntry()` | Adds genres and listing_type to entries |
| `scripts/lib/parallel-enrich.js` | `enrichEntriesInParallel()` | Fetches full listing text in parallel browser tabs |
| `scripts/boards/berlinmusiker.js` | `scrapeBerlinmusiker()` | Scrapes Berlinmusiker with category hints |
| `scripts/boards/musiker-sucht.js` | `extractMusikerSuchtDetailText()` | Parses full listing body from a detail page |
| `scripts/boards/musiker-sucht.js` | `enrichMusikerSuchtDetail()` | Fetches full body from musiker-sucht detail pages |
| `scripts/boards/musiker-sucht.js` | `scrapeMusikerSucht()` | Scrapes musiker-sucht with listing hints |
| `scripts/boards/noisy-rooms.js` | `scrapeNoisyRooms()` | Scrapes noisy-rooms.com community |
| `scripts/boards/backstagepro.js` | `buildListingUrl()` | Builds paginated Backstage PRO Berlin URL |
| `scripts/boards/backstagepro.js` | `parseRubrikHint()` | Maps Backstage rubrik to listing type hint |
| `scripts/boards/backstagepro.js` | `loadBackstageproPage()` | Loads index pages with retries until listings appear |
| `scripts/boards/backstagepro.js` | `loadBackstageproDetailPage()` | Loads detail pages with retries for enrichment |
| `scripts/boards/backstagepro.js` | `extractBackstageproDetailText()` | Parses Details and Werdegang from detail pages |
| `scripts/boards/backstagepro.js` | `enrichBackstageproDetail()` | Fetches full text from backstagepro detail pages |
| `scripts/boards/backstagepro.js` | `scrapeBackstagepro()` | Scrapes Berlin listings from backstagepro.de |
| `scripts/boards/bandmix.js` | `loadBandmixPage()` | Loads Bandmix pages through Cloudflare |
| `scripts/boards/bandmix.js` | `enrichBandmixDetail()` | Fetches full SUCHE/ÜBER text from profile pages |
| `scripts/boards/bandmix.js` | `scrapeBandmix()` | Scrapes Berlin profiles from bandmix.de |
| `scripts/boards/mukken.js` | `loadMukkenSearchPage()` | Loads Berlin search and reads mukken search hash |
| `scripts/boards/mukken.js` | `parseProfileCards()` | Parses musician profiles from search-musicians API HTML |
| `scripts/boards/mukken.js` | `parseTenderCards()` | Parses Berlin search ads from tender-offers API HTML |
| `scripts/boards/mukken.js` | `enrichMukkenProfile()` | Fetches full bio from mukken profile pages |
| `scripts/boards/mukken.js` | `enrichMukkenAd()` | Fetches full body from mukken /de/sa/ ad pages |
| `scripts/boards/mukken.js` | `scrapeMukken()` | Scrapes Berlin profiles and search ads from mukken.com |
| `scripts/boards/noisy-rooms.js` | `isTruncated()` | Detects index snippets that need detail-page enrichment |
| `scripts/boards/noisy-rooms.js` | `extractNoisyRoomsDetailText()` | Parses full listing body from a detail page |
| `scripts/boards/noisy-rooms.js` | `enrichNoisyRoomsDetail()` | Fetches full body from noisy-rooms detail pages |

## Database

| File | Description |
|------|-------------|
| `supabase/migrations/20260530120000_create_entries.sql` | Creates `entries` table |
| `supabase/migrations/20260531130000_add_entry_classification.sql` | Adds `listing_type` and `genres` columns |
| `supabase/migrations/20260531140000_add_community_submissions.sql` | Adds `contact_url` and community insert policy |
| `supabase/migrations/20260531150000_add_board_priority.sql` | Adds generated `board_priority` for browse tie-breakers |
| `supabase/migrations/20260601130000_reindex_entries_by_date.sql` | Index for date-first browse sort (board_priority secondary) |
| `supabase/migrations/20260601140000_fix_bandmix_published_at.sql` | Backfill Bandmix published_at from activity labels |
| `supabase/migrations/20260601150000_deprioritize_bandmix_dates.sql` | Subtract 7 days from all Bandmix published_at values |
| `supabase/migrations/20260601120000_add_search_blob.sql` | Adds space-insensitive `search_blob` for generous text search |
| `supabase/migrations/20260602120000_user_profiles_and_messages.sql` | Profiles, `created_by`, listing messages, auth RLS |
| `supabase/migrations/20260602140000_profile_social_and_avatars.sql` | Profile social URLs, avatar storage bucket |
| `supabase/migrations/20260606180000_profile_contact_email_backfill.sql` | Backfill profile contact_email from auth.users for messaging |

## Automation

| File | Description |
|------|-------------|
| `.github/workflows/scrape.yml` | Daily cron (06:00 UTC) + manual; GitHub boards only (not Backstage — Cloudflare) |
| `docs/AUTH_AND_MESSAGING.md` | Auth (Email/Google), Resend Auth SMTP for signup confirm, listing messages |
| `docs/GOOGLE_SEARCH_CONSOLE.md` | GSC verification, sitemap submit, indexing |
| `docs/BACKSTAGE_LOCAL_SCRAPE.md` | Local Backstage screen-unlock watcher setup for macOS |
