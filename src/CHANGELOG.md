# Changelog

## 26.12.30 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.24 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.23 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.22 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.21 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Support for login history in account.
- Refined jobs and user api.


## 26.12.20 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.19 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.18 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.17 (Dec, 2026)

### Changed

- Support for logging in with timezone.
- Bug fixes and updates.
- UI tweaks. Added timezone to user profiles.


## 26.12.16 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Admin user urls refined.


## 26.12.15 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Support for jobs list in crispr page.
- Resizable table ui improved.


## 26.12.14 (Dec, 2026)

### Changed

- Added squircle icons.
- Bug fixes and updates.
- Refined pagination comp and improved dashboard.
- Refined deepmerge. added reconcile for merging zustand store settings.


## 26.12.11 (Dec, 2026)

### Changed

- Per node min opacity adjustment added.
- More support for file drop zone.
- Added drag and drop file support to matcalc.
- Support for admin job info and simplified jobs json.


## 26.12.10 (Dec, 2026)

### Changed

- Added opacity metric to network.


## 26.12.09 (Dec, 2026)

### Changed

- Admin users now a dashboard.
- Bug fixes and updates.
- Added more generic resize table for jobs.


## 26.12.08 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Admin jobs now uses a resizable table.
- Fixed export of tables not working properly when no row index given.


## 26.12.07 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Moved some rbac logic to own file.


## 26.12.05 (Dec, 2026)

### Changed

- Bug fixes and updates.
- xlsx uses dataframe interface for conversion.


## 26.12.04 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Added job colors to differentiate different job types.


## 26.12.03 (Dec, 2026)

### Changed

- Bug fixes and updates.


## 26.12.02 (Dec, 2026)

### Changed

- Bug fixes and updates.
- Elegant jobs dashboard.


## 26.12.01 (Dec, 2026)

### Changed

- Added resize jobs table.
- Added jobs listing.
- Bug fixes and updates.
- Job file download works.


## 26.11.30 (Nov, 2026)

### Changed

- Bug fixes and updates.
- Xlsx conversion refined.


## 26.11.29 (Nov, 2026)

### Changed

- xlsx now uses query params for options. New QueryBuilder to improve on URLSearchParams.
- Bug fixes and updates.


## 26.11.28 (Nov, 2026)

### Changed

- Bug fixes and updates.
- Simplified file opening to standardize on File objects rather than custom json objs.


## 26.11.27 (Nov, 2026)

### Changed

- Bug fixes and updates.
- Added job file download link.


## 26.11.26 (Nov, 2026)

### Changed

- Bug fixes and updates.
- Added crispr jobs app.
- Added crispr job app.
- Material checkbox.


## 26.11.25 (Nov, 2026)

### Changed

- Bug fixes and updates.
- Added support for listing jobs.


## 26.11.23 (Nov, 2026)

### Changed

- Bug fixes and updates.


## 26.11.16 (Nov, 2026)

### Changed

- Bug fixes and updates.


## 26.11.14 (Nov, 2026)

### Changed

- Bug fixes and updates.


## 26.11.13 (Nov, 2026)

### Changed

- Bug fixes and updates.
- Added some support for future use of msgpack.


## 26.11.12 (Nov, 2026)

### Changed

- Bug fixes and updates.


## 26.11.11 (Nov, 2026)

### Changed

- Refined zoom slider.
- Bug fixes and updates.
- Material slider. Seq browser scale now uses settings rather than track props.
- Added material slider.
- Switch now supports variants and we default to a material switch instead of the older ios style.


## 26.11.10 (Nov, 2026)

### Changed

- Fixed setColNames not initializing opts correctly.
- UI update to gex.
- Bug fixes and updates.


## 26.11.09 (Nov, 2026)

### Changed

- Bug fixes and updates.


## 26.11.0 (Nov, 2026)

### Changed

- Added more support for reduced motion.
- Simplified underline tabs UI animations. Refined tick labelling to better cope with ticks at non-integer positions, e.g. 2.5 is now 2.5 instead of rounding to 3.
- Bug fixes and updates.


## 26.10.0 (Oct, 2026)

### Changed

- Bug fixes and updates.
- Versioning switch to yyyy.mm.dd.build.


## 93.4.0 (Oct, 2026)

### Changed

- Rev comp UI updated to match other apps.
- Removal of line strech animations that use two lines trick and instead now uses one line.
- Added grain to gradients. Refined gsap timelines for better reuse and performance.
- Bug fixes and updates.
- Added pointer cursor to network nodes to better indicate they are clickable.


## 93.2.0 (Oct, 2026)

### Changed

- Added network session store for data that doesnt need saving between sessions.
- Volcano can now remember some axis settings.
- Matcalc has more responsive UI and some more colorful icons.
- Use of download image icon in apps that only allow image saving.
- Network now uses nano id since we can be working with a lot of nodes and edges.
- Refined font api.
- Volcano plot size now in settings.
- Ext gsea now supports margins around each plot.
- gsea plot now has inner margin for each graph to allow for spacing.
- Margin now uses num sliders.
- Refined toolbar UI.
- Ext gsea now uses own margin that is more generous than the original gsea plot.
- heatmap now uses some saved settings.
- heatmap now supports margin.
- Bug fixes and updates.
- gsea plot now has margin support.
- Added margin support to ext gsea.
- Fixed volcano not using index col when loading text file.
- Added empty dataframe and series support.
- Refined dataframe api.
- Adding null support to dataframes for missing data.
- Annotationdataframe now has api to set col and row vars.


## 93.0.0 (Oct, 2026)

### Changed

- Created stats folder for math functions.
- Added test for mann-whitney and fixed bug.
- Volcano now supports margins.
- Refined volcano UI with support for custom colors or heatmaps and more intuitive button names.
- Volcano plot order adjusted to put colored dots on top.
- Volcano now uses colormap. Labelled nodes are drawn on top of others to make visualization better.
- Added rocket heatmap.
- Refined volcano UI.
- Fixing italics etc in some math notation in icons and labels.
- Added log dialog.
- Simplified dataframe ui with better typing and use of opt args.
- Icons now support full color gradients.
- Added power dialog to matcalc to complement log.
- Col-dataframe now adds index to series in cols(). Moved SeriesData to cell and renamed Cell.
- Bug fixes and updates.
- Refined coldataframe.
- Col-dataframe now properly uses columns of data rather than a 2D array.
- Volcano now uses crosshair.


## 91.8.0 (Oct, 2026)

### Changed

- Volcano now has its own app.
- Refined volcano ui.
- Refining dataframe api for consistency and transition to better version of annotation dataframe.
- Added types to indexes and series.
- Added deepmerge to handle migrating localstorage setting updates. Added more test cases and fixed some that failed.
- Revised auto label on volcano. Items sort. Double click on circles to label.
- Bug fixes and updates.
- Added reset to volcano plot settings.
- Added extendible fields to indexes.
- More refinements to dataframes with prep to remove annotationdataframe.
- Network now has reset settings button.
- Refined footer control. Network dialog hides immediately and now indicator shows when simulation is running.
- Bubble plot now supports borders per group.
- More support for reduced motion. Fixed Bubble toolbar being wrong height.
- Added hook support for reduced motion.
- Bubble plot has full support for groups.
- Bubble plot supports groups.
- Adding support for split groups to gsea bubble.
- Make more readonly arrays to strengthen api design.
- network edge no longer restricted by min. Edges now support dashed array.
- Refined app icons. Simplifying network dialog.
- v2 now called baseui.


## 91.6.0 (Oct, 2026)

### Changed

- Added dataframe created by copilot. might integrate some designs into anndataframe.
- AppIcon now has separate animated version.
- Standardized collapse icon. Venn settings now supports collapse.
- Venn view toggle now in header to save vertical space.
- Dot plots now have animation effects.
- Dot rendering in heatmap now correctly accounts for space occupied by grid lines.
- Venn list ui tweaked.
- Venn lists revised to remove accordions and use enter key to update to make lots of lists more performant.
- Heatmap settings now checks if plot exists before rendering.
- Venn now supports much larger sets. Fixed trying to generate too many combinations above 4 samples.
- Text now has cut,copy,paste toolbar. Accordions revised. Use of checkboxes in accordions to reduce UI clutter of seeing switches.
- Switch animations tweaked.
- Bug fixes and updates.


## 91.4.0 (Sep, 2026)

### Changed

- Added font edit to text editor.
- Text Viewer is now Text View.
- Text viewer now has basic toolbar ui.
- New margin UI. Lots of UI tweaks. New toolbar size.
- Make toolbar buttons a little smaller.
- Added font toolbar ui.
- Network can now auto size right margin to cope with font changes to legend.
- Network updates.
- Network reengineering to reduce re-renders. More props moved to store as there was a subtle bug caused by hooks not sharing info.
- Draggable network.
- Network can show groups in nodes.
- Oncoplot now uses crosshair.
- UI fixes.
- Replace mouse events with pointer events.
- Lollipop now uses crosshair.
- Redesigning lollipop tooltips.
- App reorg with expanded ngs modules.
- Motifs now calculates letter width correctly.
- Heatmap now uses some d3 rendered cells.
- Zoom is now value based and removes the bounding to levels.
- Added default clipping to axes.
- Bug fixes and updates.


## 91.2.0 (Sep, 2026)

### Changed

- Added margin props to network. Auto fit now uses animation.
- Network support for turning of edges of hidden or translucent nodes.
- Network edge highlight, edge opacity varies when nodes are translucent.
- Clamping now works.
- Auto fit now works with d3 network.
- network now has smooth animation using d3.
- Create d3 version of network renderer.
- Crosshair more efficient with fewer conditional renders. UI tweaks to reduce space used by network UI elements.
- UI tweaks.
- Updated app info page.
- Crosshair redesigned to look more elegant and move with animation effects.
- Fixed selectlist to use truncating span and then made it work with items and a custom formatter.
- Network label positions now in dropdown menu to save UI space.
- Reduced size of sidebar props. Switched network to use running system to create running indicators.
- Network groups now save color preferences.
- Standardized svg mouse interaction rect.
- Network centralized most mouse events to reduce need for listeners on every node.
- Bug fixes and updates.
- Network now allows node labels to be turned on and off in either all label or no label mode so user can easily label a new few nodes or turn off a few if all nodes are shown.
- Netwok has view toolbar.


## 91.0.0 (Sep, 2026)

### Changed

- Combined nodes and columns into one prop panel in network to reduce tab switching.
- App page icons ui overhaul.
- Network legend has better reflow for larger fonts with variable spacing as font size increases.
- Network hidden nodes can now be shown as translucent with adjustable opacity.
- Network has ability to hide nodes.
- Network legend now uses autotickinterval to create a nice legend.
- Gsea bubble now uses crosshairs and has some bubble animations.
- Added test page for experiments that might be put into components.
- heatmap now has support for area scaling of dots.
- Gsea bubble now uses slider for radius.
- Integrated node radius size into heatmap, bubble and network so they all behave in the same way.
- Added network support for using edge strength and showing node size from area rather than linear.
- Bug fixes and updates.
- Renamed size props to metric1 and metric2 in network to make it more obvious what they are.
- UI fixes to allow for secondary size use in network plot.
- Support for secondary size metric in network to color nodes.
- Lots of ui fixes to network. Enhanced legend, turn groups on and off.
- Lots of UI fixes to network.
- More props for network rendering.
- Added support for groups with color to network.


## 89.8.0 (Sep, 2026)

### Changed

- New network dialog for picking cols.
- bottom bar now shows full filename in tooltip.
- Started new network app.
- tooltip renderer simplified and moved out of client layout since it seems to double render.
- Dot plot now correctly shows dots. Right legend placement adjust on heatmaps.
- heatmaps now use memo and have rendering tweaks.
- Preference for moving elements using <g> rather than with component itself.
- Cross hairs now work on gsea plots with multiple rows and cols.
- Colormaps now default to 32 color quantization. GSEA hits now render as paths grouped by quantized colors.
- ExtGSEA uses more gsea props for consistency. Sliders have manual input.
- New message system for showing when something is running.
- ExtGSEA modified to use weights for genes that do not affect inGeneset so misses are correctly calculated.
- Support for upper triangular display of heatmaps when square.
- Bug fixes and updates.
- Added back abilty for user to specify their own colors for GSEA gene hits.
- Added simple text viewer app.
- Support for gradient weight on hit color in GSEA plots.


## 89.6.0 (Sep, 2026)

### Changed

- GSEA and ExtGSEA now use colormaps to render.
- Added support for extgsea to use cmap to color hits.
- GSEA now uses score to color bars and has opacity support.
- GSEA now has score and esScore so we can give two scores to a gene, its original score than then the running enrichment score it is assigned.
- Revised argsort. Refactored ext gsea. Viper now sorts genesets even if unneccessary.
- Refined names for gsea and ext gsea to be less confusing.
- ext gsea shares more code with original gsea plot. Ext gsea now plots the full es for the curve to make line smoother.
- Smaller header links grid.
- crosshair supports content. crosshairs now in fixed positions for gsea.
- More removal of duplicate code in ext gsea and optimizing dependencies.
- Simplified ext gsea svg. Crosshair now works for up/down genes seperately.
- Split ext gsea into separate files since its a lot of svg.
- Added support for crosshair to ext gsea.
- run ext gsea now in helper hook.
- Bug fixes and updates.

### Fixed

- ExtGSEA ES score now inverted properly when phenotypes inverted.


## 89.4.0 (Sep, 2026)

### Changed

- Refined zoom system. ExtGSEA now supports zoom.
- Removed levels from zoom.
- Ext gsea in matcalc now working.
- Support for controlling titles in Ext GSEA UI.
- Added Ext gsea weighting by gene option to UI.
- Better support for abbreviations in app info for configuring icons.
- Sidebar layout of matcalc changed to move groups and filters around.
- Add gene weight option to control opacity of gene bars in Ext gsea.
- Improved ui for customizing ext gsea plots.
- Added viper interface for ext-gsea. More support for multiple axes.
- Ext gsea support for weighted hits.
- Can plot viper output as gsea.
- Ext gsea now own module and api closer to original gsea. Added viper tools for converting viper output to gsea.
- More optimizations for tooltips.
- Sped up heatmap rendering.
- Svg rendering and tooltip speedups.
- Gsea render sped up and now has working crosshair.
- Bug fixes and updates.

### Fixed

- Permutation now correctly randomizes indices.


## 89.2.0 (Sep, 2026)

### Added

- Support for colorbar axis in heatmap using axes store api.

### Changed

- Render speedups to oncoplot and gsea plot by memoing more functions and narrowing store scopes.
- Added ability to add axes menu to gsea plots.
- Axis controls now support using ranges for specifying ticks and tick labels.
- Motifs now fully supports new axis system. Letter position rendering now uses axis rather than fixed sizes.
- Ext gsea switched to new axis system.
- Oncoplot switched to new axis model.
- Lollipop switched to new axis model.
- Switched motifs to new axis system.
- Volcano now use new axis system.
- GSEA plot now uses new axis system.
- Gsea bubble now has support for new axis system.
- Axes provider overhauled to include groups.
- Bug fixes and updates.
- Venn svg now has margins.
- Heatmap can now be scaled through ui rather than with a setting.
- Revised venn clustering. Cluster props to make plot look better.

### Fixed

- Fixed axis lengths.


## 89.0.0 (Aug, 2026)

### Changed

- Added paste support to venn. Adjust size default size of trees.
- Venn lists can be removed.
- Venn now supports heatmaps. Rendering moved into hook rather than page. Support for gaps in heatmaps.
- Ability to edit individual axes.
- Fixing UI issues with axes.
- Transition to new axis system.
- Switched axis to plain object rather than class for preparation of user editing.
- New axes provider for allowing axes to be updated.
- Bug fixes and updates.
- Tooltips refined.
- New client layout. Tooltips now uses a store instead of being a provider.

### Fixed

- Heatmap tooltips now in correct position.


## 87.8.0 (Aug, 2026)

### Changed

- UI fixes.
- Switch to using checkboxes for more settings to reduce clutter from switches.
- Refined oncoplot tooltips.
- New unified tooltips. Fixed minor axis ticks not being generated when major ticks set.
- Added tooltip context for standardizing tooltips.
- Gsea bubble now uses portal for tooltips.
- IAxisConfig now exists for configuring axes through props.
- History dev panel now updates when plots are added.
- Refactored history to split actions into separate files for managability.
- Added axis provider to make sharing user defined axis properties easier.
- Updated some Axis UI labels.
- Icon refinements. Global settings dialog now simplified to directly add apps rather than flakey registration system.
- Fixed left axis minor ticks not using offset. Refined ExtGSEA axes display.
- Refined zoom controls to simplify channel system.
- ext scroll card now allows heading elements. Refined SVG to screen coordinate mapper functions.
- Added small margin defaults. Adjusted margins on GSEA plot.
- Improved oncoplot sorting within groups. Changed loader to use set rather than opening lots of files.
- Bug fixes and updates.
- Improved select all ui in gsea plot.
- New axis editing ui.


## 87.6.0 (Aug, 2026)

### Changed

- SVG saves now managed by centralized provider to track svg refs.
- Compact display layout for bubble.
- New centralized registration system for svg to track owner of ref.
- New axis UI with colorbar axis separate from x y.
- Greater integration of axis and settings properties. Axis props now optional and only override global settings if present.
- Added deepmerge to unify axis edb settings and settings in axis with axis obj taking priority if props are present so we can have unified axes, but optionally customize them adhoc as needed.
- Some axes now correctly respond to tick props panel changes.
- Axis now has proper tick params to control when shown.
- Standardizing more axis properties.
- Integration of centralized settings to control axis appearances.
- Bug fixes and updates.


## 87.6.0 (Aug, 2026)

### Changed

- Colorbar now uses axes to set size. Expanded about dialog.
- Improved axis objects with minor tick support.
- Fixed gsea store not showing filtered genesets. Added sort order to filtered list. Display props now context aware for the view.
- Bug fixes and updates.
- GSEA plot can now draw bubble plots.
- GSEA bubble now supports grid layout.


## 87.4.0 (Aug, 2026)

### Changed

- Started to merge bubble plot with gsea plot as can generate both from gsea output.
- Redesigned gsea plot gene set selection ui.
- Added pathway filter feature.
- Added zoom callback to get rid of need for hydrated listeners.
- Added hydration checks to stores.
- Added hydrated effect for loading stores without sync issues.
- Simplified sidebars to stop context problems on hot loading.
- GSEA plot now works with affymetrix data.
- volcano now uses p-value thresholds in normal scale, but converts between linear and log space for user.
- Added paste table option to matcalc. Added paste hook.
- Color map menu now nested.
- Bubble plot now supports add-hoc sorting.
- Bug fixes and updates.

### Fixed

- GSEA bubble nes axis can now be set by user.


## 87.2.0 (Aug, 2026)

### Changed

- new color map icon.
- Colormaps now have id.
- Added sort options to GSEA bubble.
- GSEA bubble now has own app.
- Moved gsea bubble into own app.
- GSEA dot now has refined tooltips.
- Added GSEA dot plot tool.
- Sped up hypergeometric using revised lnbinomial function.
- Pathway now works with multiple gene sets.
- Change output to remove commas to stop locale issues such as France.
- Increase debounce on numerical input to make typing easier. Volcano now loads auto labels into label box so user can customize.
- Volcano now deals with missing p-values by clamping them.
- Auto label points on volcano plot.
- Gsea plot now loads preranked data.
- Fixed p-value and threshold filter on volcano by adding proper bounds and removing unneccessary log conversion.
- Bug fixes and updates.
- Revised save table dialog.


## 87.0 (Jul, 2026)

### Added

- Added support for multiple column row groups to svg to display multiple tracks.

### Changed

- Switched to ts 7.
- Added hub edit ability to hubs-dialog.
- seqs dialog replaced with hubs dialog which will become a hub centric dialog.
- Added hub store for storing user data in indexdb.
- genesets now part of trackable history.
- Fixed volcano not showing.
- Fixed boxplot. Remove motion.
- Sort ordering for groups is more robust.
- Groups rows can now be deleted through ui.
- Added version to history to make tracking updates faster.
- Fully replaced dndkit with newer version. Groups now supports multiple rows.
- Replacing dndkit legacy with new version.
- Bug fixes and updates.
- Simplified data-attributes that are conditional.


## 85.8.0 (Jul, 2026)

### Changed

- Added more vitests.
- Import table dialog updated.
- Refined tab selector animations. Refined virtual dataframe rendering.
- Gex now uses toggles to select datasets since radio buttons look ugly and dated most of the time.
- Gene expression now uses collapse tree.
- Improved parsing of clinical data for oncoplots.
- UI refinments. Table viewer cleaned up.
- ts6 check moved to pnpm-workspace.yaml.
- Motif to gene now works without selecting a column beforehand.
- Added action dialog layout for a mac like style for action dialogs. Ext gsea now works with contexts.
- Bug fixes and updates.
- Matcalc group name edit now works correctly. Exact match is now tied to group rather than global setting.


## 85.6.0 (Jul, 2026)

### Added

- Added new card layout for dialogs which looks nicer than the settings accordion.
- Added ios toggles with animation.

### Changed

- Add safari tabs.
- Fix lighthouse issues.
- UI refinements.
- Sankey now has proper fill properties for nodes and links and we can color all links and nodes independently.
- Added debounce to zoom slider as well as a user check to prevent race condition between slider and zoom menu.
- UI tweaks.
- IOS slider UI simplified. More use of sliders. GSEA plot using more debounce to keep UI response when showing a lot of plots.
- Bug fixes and updates.
- Fixed Variants UI and added more Fill and Outline UI elements.
- Now uses tinycolor2 for dealing with colors with alpha and swapping between hex and rgb.


## 85.4.0 (Jul, 2026)

### Added

- Added fill and line prop buttons into UI to improve look and feel.
- Added custom colors.
- New outline line dialog. GSEA supports single line for leading edge.
- GSEA plot now supports inverting plots.

### Changed

- Now uses tinycolor2 for dealing with colors with alpha and swapping between hex and rgb.
- GSEA right leading edge now finishes at end of plot.
- UI refinements.
- Zoom settings now check zoom has changed before broadcasting change to prevent race conditions when loading settings from localstorage.
- Revised colorpicker api to use more optional params.
- GSEA plot renderer split to make more managable. UI tweaks.
- Removal of more toasts. Side tab UI updated.
- Now correctly checks for GSEA plot line endpoints finish at y0 and adds additional points if they do not.
- Bug fixes and updates.


## 85.2.0 (Jul, 2026)

### Added

- Added animation to sidebar tabs.
- Added Sankey app and moved sankey code to this.
- Added ability to move sankey nodes with mouse.
- Sankey dialog now allows for col selection.

### Changed

- Refined sankey UI.
- Added mousemove code to sankey.
- Added clear genesets and groups feature.
- Resizable sidebar now uses slot system similar to footer to allow placement of components in header. This seems more robust than the portal method.
- Bug fixes and updates.
- Sankey now uses sliders in UI.
- Sankey can now create plots from sheet. Matcalc file tree simplified. Fonts now support rotation.


## 85.0 (Jun, 2026)

### Added

- Initial working version of sankey plot.
- Fix default theme color when no color specified.
- Added X in Y filter.
- Added save table dialog.
- History provider to replace history store.

### Changed

- Fixed signout workflow. Auth redirects now handled via edbsession store.
- Sankey now uses d3-sankey.
- Added d3-sankey to do layout for me.
- UI fixes.
- Added render prop to ITab to separate rendering JSX directly or through component ref.
- tabrenderer no longer supports ReactNode since too annoying to detect when it is an ITab or ReactNode.
- Remove lots of console.log statements.
- Refined settings dialog.
- Tabbed dataframes now uses history to render. Lots of UI fixes for new layout system.
- Removal of history reorder of sheets and plots.
- All apps now compile.
- open files now uses document.createelement to make custom input as more reliable than old method of using input with a ref and triggering click.
- Gsea convert has refined tab changes.
- Added footer context to make footer manipulation easier. More matcalc functionality moved to specific toolbars.
- Refactored matcalc toolbars into own components.
- Add more usecallbacks in contexts to stabilize functions.
- heatmap panel now uses resizable sidebar to get rid of heatmapcontext error using tabs.
- Added support for tabs to take component refs and render on the fly.
- Tabs scoped to apps. More UI controlled through tabs context rather than passing by props.
- Refined theme manager to work with next and added inline script to set theme.
- AppInfo now a provider rather than a store.
- Implemented history provider across apps.
- Bottombar no longer triggers stack overflow.
- Moved changelog src file.
- Added history provider for scoping history to each app.
- Compiles with all recent updates.
- Bug fixes and updates.
- Updated to match Astro version.


## 32.8.0 (Apr, 2026)

### Changed

- Bug fixes and updates.
- Updating libs etc to match Astro.


## 32.6.0 (Apr, 2026)

### Changed

- Fixes for auth0 login.
- Bug fixes and updates.


## 32.4.0 (Apr, 2026)

### Changed

- Bug fixes and updates.
- Nextjs version now compiles.
- Bug fixes and updates.


## 32.2.0 (Apr, 2026)

### Changed

- Bug fixes and updates.


## 32.0 (Apr, 2026)

### Changed

- Bug fixes and updates.


## 30.8.0 (Sep, 2025)

### Changed

- Bug fixes and updates.
- UI tweaks.
- Bug fixes and updates.

### Fixed

- Fixed help url.


## 30.6.0 (Sep, 2025)

### Added

- Added more UI effects.
- Added more animation effects.

### Changed

- Bug fixes and updates.

### Fixed

- UI fixes. Allow request errors to return json messages.


## 30.4.0 (Sep, 2025)

### Added

- Added icon transition animations.

### Changed

- Improved animation effects in groups.
- Bug fixes and updates.
- UI tweaks.


## 30.2.0 (Sep, 2025)

### Added

- Adding generic components and some UI animations.

### Changed

- Bug fixes and updates.
- Improving lighthouse scores with aria fixes.
- Bug fixes and updates.


## 30.0 (Sep, 2025)

### Changed

- Bug fixes and updates.
- Lots of UI fixes to Mutations.
- Mutations UI tweaks.
- Bug fixes and updates.
- UI tweaks to seqbrowser dialogs.


## 28.8.0 (Sep, 2025)

### Added

- Added store to mutations.

### Changed

- Bug fixes and updates.

### Fixed

- Fixed gene search.


## 28.6.0 (Sep, 2025)

### Changed

- Bug fixes and updates.
- Added uuid v7 support.
- Bug fixes and updates.
- Fix UI inconsistencies when showing signin button in header.


## 28.4.0 (Sep, 2025)

### Added

- UI tweaks and flourishes. Simplified layout structure.

### Changed

- Lots of Venn UI fixes.
- Bug fixes and updates.
- Removal of nanostores.


## 28.2.0 (Sep, 2025)

### Added

- Added animations to venn.

### Changed

- Bug fixes and updates.

### Fixed

- Fixed title on color picker buttons.


## 28.0 (Sep, 2025)

### Changed

- Bug fixes and updates.
- UI fixes.
- Add suspense to signout pages.
- Fixing Auth0 workflow.
- Venn improvements using debounce to make user input feel faster.


## 26.8.0 (Sep, 2025)

### Changed

- Refined stores to deal with partial updates to reduce all settings being overwritten.
- Lots of Venn UI fixes.
- Bug fixes and updates.
- Venn UI fixes.


## 26.6.0 (Sep, 2025)

### Added

- Added 4 way venn.

### Changed

- Bug fixes and updates.
- Added simplified SVG Venn diagram creator.


## 26.4.0 (Sep, 2025)

### Changed

- UI tweaks.
- Switched to NextJS auth0.
- Bug fixes and updates.


## 26.2.0 (Sep, 2025)

### Added

- Added table viewer. Fixed build errors.

### Changed

- Bug fixes and updates.
- Refined switch.
- Bug fixes and updates.
- Tab UI fixes.


## 26.0 (Sep, 2025)

### Changed

- Bug fixes and updates.
- Tab UI tweaks.
- Bug fixes and updates.
- UI tweaks to switch and accordion.


## 24.8.0 (Aug, 2025)

### Added

- Added support for OTP login. Improved error handling in httpfetch.

### Changed

- Revised login with email and OTP.
- Fixed seqbrowser not showing gene symbols. Moved more data into location context for easier management.
- Gene name is now symbol.
- Switched geneSymbol to geneName for new API compatibility.
- Bug fixes and updates.
- Revised annotation modules.
- Updated libs.
- Bug fixes and updates.


## 24.7.0 (Aug, 2025)

### Changed

- UI fixes.
- Changed more nanostores to zustand.
- Bug fixes and updates.
- UI fixes. Changes to single cell module.
- Bug fixes and updates.
- Updated help urls.

### Fixed

- Fixes to help system.


## 24.6.0 (Aug, 2025)

### Changed

- Improved help.
- Refined help.

### Fixed

- Bug fixes and updates.
- Fixed help url.
- Fixed help routes.
- Fixed help side menu.


## 24.5.0 (Jul, 2025)

### Added

- Added help infrastructure and page creation.

### Changed

- Help system working.
- More robust CSRF handling. Revised account page.
- Fixes to auth stores and seq browser. UI fixes.

### Fixed

- Bug fixes and updates.


## 24.4.0 (Jul, 2025)

### Added

- Added loaded state to auth stores so we can understand if user is logged in, login failed, or we are waiting for data to hydrate.

### Changed

- Simplified core providers. Added fetchquery to some stores.
- Fixed SSR hydration of bottom bar using rand ids from sheets by only rendering on mount.
- Auth workflow with nexjs specific fixes.

### Fixed

- Bug fixes and updates.


## 24.3.0 (Jul, 2025)

### Added

- Help pages now partially render.

### Changed

- Removed export. Added redirects. Switched to Image.

### Fixed

- Bug fixes and updates.
- Added changelog page.
- Bug fixes and updates.


## 24.2.0 (Jul, 2025)

### Changed

- Single cell datasets now uses useQuery. Dataset selection moved to header.
- Modified axis clipping to be more consistent.
- Single cell now uses context for plot data so we can make plots with multiple datasets if desired.
- Fixed input size issue on dataframe and some UI fixes to axes.

### Fixed

- Bug fixes and updates.
- Fixed colormap button in umap not updating color scheme.
- Bug fixes and updates.


## 24.1.0 (Jul, 2025)

### Changed

- Switch to clsx from class-names.
- Refactored some code.
- Removed ripple for the moment.
- Support scripts use tsx to make them easier to manage.

### Fixed

- Bug fixes and updates.


## 24.0 (Jul, 2025)

### Added

- Toolbar UI now supports single ribbon view.
- Lollipop UI tweaks.
- Added support for porportional lollipops and counts.

### Changed

- Message bus now uses zustrand.
- Graph axis now based on d3 for ease of development.
- Zoom now uses provider model, virt dataframe can turn off zoom, changed more selected to checked for consistency.

### Fixed

- Bug fixes and updates.
- Lollipop features enforce end greater than start and stop svg rect with negative widths.
- Bug fixes and updates.


## 23.9.0 (Jul, 2025)

### Added

- Added single lollipop view to lollipop and more animations.
- Added logic for dealing with overlapping nodes for fixing layout issues.
- Autocomplete header for lollipop.

### Changed

- Removed space between switch prop rows.
- Lollipop now uses adjustable widths and heights.

### Fixed

- UI tweaks.
- Fixed lollipop tooltips out of sync.
- Added max variant view to lollipop. Settings tabs now uses zustrand store.
- Bug fixes and updates.


## 23.8.0 (Jul, 2025)

### Added

- Support for gene search of protein table and warnings for bad proteins in lollipop.
- Added padding to reduce lollipop size and improve visuals.
- Simplified lollipop. Custom AA colors menu.
- Added aa colors to lollipop.
- Lollipop context now serializable to session.
- Matcalc now supports lollipops.

### Changed

- Lollipop UI updated.
- Refined numerical input to add more display space.

### Fixed

- Bug fixes and updates.


## 23.7.0 (Jul, 2025)

### Added

- Lollipop legend revised.
- Lollipop features now have z-order.

### Changed

- Switch lollipop plot provider to zustrand lollipop store.
- Refined auth0 login. Csrf now uses zustrand store.
- Cleaned up three color menu.
- csrf uses localstorage.

### Fixed

- Change csrf token storage.


## 23.6.0 (Jul, 2025)

### Added

- Added position tooltip to lollipop sequence.

### Changed

- Changing lollipop features now uses tabs to manage setting multiple colors.
- Refined Auth0 workflow to cope with url redirects.
- Changed oauth2 to Auth0.
- Changed some aa colors and improved parsing of variants.
- Protein sequence and aa are not independent so lollipop is more flexible.
- Lots of UI fixes to lollipop.

### Fixed

- Lollipop UI fixes.
- Fixed feature display in Lollipop.


## 23.5.0 (Jun, 2025)

### Added

- Lollipop can save features.
- Added db filter to lollipop.

### Changed

- Revised uniprot search.
- Added border control to mutations in lollipop.
- Lollipop works and moved to prod.
- Redesigned lollipop app.

### Fixed

- Lollipop no longer tries to autoplot when table is loaded.
- Revised uniprot search.


## 23.4.0 (Jun, 2025)

### Added

- 404 with animated dinosaur easter egg.
- Custom 404 page.

### Changed

- Improvements to Auth0 login.

### Fixed

- Bug fixes and updates.


## 23.3.0 (Jun, 2025)

### Added

- Sessions now use CSRF protection. Refined account update page.
- Added more csrf checks.
- Update user now uses short lived update token.

### Changed

- UI fixes to sign in process.
- Refined sign in.
- Tweaks to sign in ui.
- Sign in menu and dialog UI tweaks.

### Fixed

- Bug fixes and updates.


## 23.2.0 (Jun, 2025)

### Added

- Added signedout page to complete signout process.

### Changed

- Sign in menu and dialog UI tweaks.
- Updated sign in menus and passwordless login.
- UI fixes.
- Auth workflow revised.

### Fixed

- Bug fixes and updates.


## 23.1.0 (Jun, 2025)

### Added

- Signin uses form validation.
- Added support for supabase login.
- Added support for supabase.
- Added more features to single cell for plotting gex in specific clusters.
- Added more customizable props to gene view in seq browser.

### Changed

- Sign in now uses zod for validation. Input placeholder works.

### Fixed

- Bug fixes and updates.
- Fixed canonical filter not working.


## 23.0 (Jun, 2025)

### Added

- Added more customizable props to gene view in seq browser.
- Added gene controls to seq browser toolbar.
- Added support for simple view and dense display for genes in seq browser.
- Added hide side bar option to menus.

### Changed

- Updated seq browser ui.
- Gex and cluster umaps now work together. More props moved to plot grid store and out of settings.

### Fixed

- Bug fixes and updates.
- Gene search working again.
- Bug fixes and updates.


## 22.9.0 (Jun, 2025)

### Added

- Added reds colormap.
- More support for multiple scrna gene plots.
- Added plot store for scrna to control multiple plots on grid.

### Changed

- Saving image now more robust by declaring min size.
- Tranfer more props related to plot at runtime p plot-props-panel.
- Use kebab-case for type literals.

### Fixed

- Bug fixes and updates.
- Move scrna plots to plot store model.
- Bug fixes and updates.


## 22.8.0 (Jun, 2025)

### Added

- UMAP supports grid mode.
- More color maps and improved colormap UI.
- Support for scrna gex with adjustments and lots of UI fixes.
- Added colormap generator and new gray red color map.
- UMAP can now show legend.
- Added genes module to single cell.

### Changed

- UMAP image now without useless white border.

### Fixed

- Added support for loading clusters and colors from db.


## 22.7.0 (Jun, 2025)

### Added

- Ability to customize cluster colors on UMAP.
- Single cell now supports clusters, gex and cluster labels and improved rendering.

### Changed

- Moved clusters to their own panel.
- More standardized svg creation.
- further standardized svg creation.
- Standardized svg creation.
- Revised saving system that auto creates and destroys links as necessary.
- Changed EnsemblId to geneId so it is less specific and more universal.
- UMAP renamed to Single Cell.


## 22.6.0 (Jun, 2025)

### Added

- UMAP now supports gene exp umaps.
- UMAP now has better colormap support.

### Changed

- Simplified UMAP gene search.
- Added autocomplete for genes to UMAP.
- Revised some core search functions.
- Added persistent umap settings.

### Fixed

- RGB hex conversion.
- Improved canvas scaling.


## 22.5.0 (May, 2025)

### Added

- Added features to UMAP module.

### Changed

- Dot plot auto color now has threshold control. Numerical spinners respond to long press mouse and keyboard events.
- Heatmap groups now pinned to plot so modification of groups do not force plot updates.

### Fixed

- UMAP now displays umaps from database.
- Fixed row/col addressing in annotation data frame.
- Moved color consts to lib colors.
- Dot plot properly ignores zero values when threshold filter on.


## 22.4.0 (May, 2025)

### Added

- Dot plot legends and cells have lots more configuration options and ability to set titles.
- Added border controls for dot plot cells.

### Changed

- UI tweaks.
- Revised plot toolbar UI.
- UI fixes.
- Dot plot value render can ignore zeros.

### Fixed

- Colormap icon rendering updated.
- Textarea not appearing.
- Removal of log statements.


## 22.3.0 (May, 2025)

### Added

- Changelog has cache mode.
- Improved changelog.
- Plot dot plots with log2 data, but show original data.

### Changed

- Cell decimal place UI for dot plot made clearer.
- Dot legend decimal places match cells.
- Z-scores check for std zero.

### Fixed

- UI fixes.
- Dot plot reset now works.
- Dot plot legend shows unadjusted counts.
- Option to trim whitespace when opening files.
- Removed glass UI from open file.


## 22.2.0 (May, 2025)

### Added

- Support for reading BigBed files.
- Support for dot plots using table data as dot size.

### Changed

- Lots of UI tweaks to fix inconsistent labels, colors, sizes, corner roundings etc.


## 21.6.0 (May, 2025)

### Added

- Seq browser supports loading BigWig files.

### Changed

- Group and gene set colors can now be set from the side pane as well as the edit dialog.
- Multiple locations are supported in the seq browser using the Locations tab.


## 21.3.0 (Mar, 2025)

### Added

- Added hubs module for viewing data in the UCSC Genome browser.
- Added GEX module to Matcalc.
- Added hubs module for viewing data in the UCSC Genome browser.
- Table viewer app for displaying arbitrary tables in second window.

### Changed

- Table view now supports multiple column indices.
- Save as dialogs now allow name to be changed.
- Modules renamed to apps. Existing modules will continue to work at the old urls.
- Header menu reorganized.
- Motifs now has persistent settings.
- UI refreshes to fix inconsistencies.
- Revised sign in dialog.


## 20.7.0 (Jan, 2025)

### Added

- Added ruler component to seq browser.
- Seq browser supports showing multiple locations.
- Ability to perform genomic multiway and one way overlaps.

### Changed

- Refreshed UI.


## 20.4.0 (Dec, 2024)

### Added

- Genesets grouping to MatCalc.
- Sequence browser for NGS data.
- Option to show only canonical genes in Seq Browser.
- Ability to save seq browser tracks for later reuse.

### Changed

- More properties added to My Account.
- New settings dialog for altering dark mode.
- Sign in now uses Auth0 workflow.


## 19.8.0 (Dec, 2024)

### Added

- General purpose gene set storage in MatCalc UI.
- Extended GSEA module in MatCalc.
- More properties to the GSEA plots tool.

### Changed

- Groups in the groups side panel are now accented by their primary color rather than a gray selection rectangle.
- Loading a file through drag and drop now prompts users with options for opening the file.


## 19.6.0 (Dec, 2024)

### Added

- Lots of extra properties for customizing heatmaps.

### Changed

-  Heatmap trees now use paths for line rendering to improve appearance.
- Tiles are now drawn with use tag for efficiency.
- Heatmap side bar reorganized to cope with more properties..
- Row Filter feature renamed to Top Rows to better reflect what it does.

### Fixed

-  Plots are fully removed from UI when deleted.
- Groups no longer have scaling animation when loading.

### Removed

- Separate cluster button on MatCalc toolbar. Now the heatmap button does both heatmaps and clustergrams.
