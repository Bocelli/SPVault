import { PageFrame, PageFrameProps } from "./types"
import HeaderConstructor from "../Header"
import SocialLinks from "../SocialLinks"
import ImageLightbox from "../ImageLightbox"
import CharacterBanner from "../CharacterBanner"
import BacklinksPanel from "../BacklinksPanel"
import DatabaseEnhancements from "../DatabaseEnhancements"
import ComparePanel from "../ComparePanel"
import InvestigationBoard from "../InvestigationBoard"
import HomeHubCards from "../HomeHubCards"
import HomePatchCalendar from "../HomePatchCalendar"
import StoryStepper from "../StoryStepper"

const Header = HeaderConstructor()

/**
 * SilveriumDB Hybrid Frame:
 * - Persistent scrollable left sidebar with Chibi Home link, Social + Theme toggle, Search, and grouped Explorer menu
 * - Full-width center workspace (breadcrumbs + title, CharacterBanner, content/listings, StoryStepper)
 * - Backlinks ("Citato in") placed cleanly below the note/folder content so text & grids keep full width
 */
export const DefaultFrame: PageFrame = {
  name: "default",
  render({
    componentData,
    header,
    beforeBody,
    pageBody: Content,
    afterBody,
    footer,
    left,
    sidebars,
  }: PageFrameProps) {
    const slug = (componentData.fileData.slug ?? "").toLowerCase()
    const isHome = slug === "index"
    const isNotFound = slug === "404"

    return (
      <>
        <div class="left sidebar" data-sidebar-mode={sidebars?.left ?? "fit"}>
          {left.map((BodyComponent) => (
            <BodyComponent {...componentData} />
          ))}
          <SocialLinks {...componentData} />
        </div>

        <div class="center">
          <div class="page-header">
            <Header {...componentData}>
              {header.map((HeaderComponent) => (
                <HeaderComponent {...componentData} />
              ))}
            </Header>
            <div class="popover-hint">
              {beforeBody.map((BodyComponent) => (
                <BodyComponent {...componentData} />
              ))}
            </div>
          </div>

          <CharacterBanner {...componentData} />

          {isHome ? (
            <>
              <Content {...componentData} />
              <HomePatchCalendar {...componentData} />
              <HomeHubCards {...componentData} />
              <div id="sp-home-citation-slot" class="sp-home-citation-slot"></div>
            </>
          ) : (
            <>
              <Content {...componentData} />
              <StoryStepper {...componentData} />
              {!isNotFound && <BacklinksPanel {...componentData} />}
            </>
          )}

          {afterBody.length > 0 && (
            <>
              <hr />
              <div class="page-footer">
                {afterBody.map((BodyComponent) => (
                  <BodyComponent {...componentData} />
                ))}
              </div>
            </>
          )}
        </div>

        {footer.map((FooterComponent) => (
          <FooterComponent {...componentData} />
        ))}
        <ImageLightbox {...componentData} />
        <DatabaseEnhancements {...componentData} />
        <ComparePanel {...componentData} />
        <InvestigationBoard {...componentData} />
      </>
    )
  },
}
