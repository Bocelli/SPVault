import { PageFrame, PageFrameProps } from "./types"
import HeaderConstructor from "../Header"
import SocialLinks from "../SocialLinks"
import ImageLightbox from "../ImageLightbox"
import CharacterBanner from "../CharacterBanner"
import BacklinksPanel from "../BacklinksPanel"
import DatabaseEnhancements from "../DatabaseEnhancements"
import ComparePanel from "../ComparePanel"
import HomeHubCards from "../HomeHubCards"
import HomePatchCalendar from "../HomePatchCalendar"

const Header = HeaderConstructor()

/**
 * The default page frame — three-column layout with left sidebar, center
 * content (header + body + afterBody), and right sidebar, followed by a footer.
 *
 * This is the original Quartz layout, extracted from renderPage.tsx.
 */
export const DefaultFrame: PageFrame = {
  name: "default",
  render({
    componentData,
    header,
    beforeBody,
    pageBody: Content,
    afterBody,
    left,
    right,
    footer,
    sidebars,
  }: PageFrameProps) {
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
          <Content {...componentData} />
          <HomePatchCalendar {...componentData} />
          <HomeHubCards {...componentData} />
          <hr />
          <div class="page-footer">
            <BacklinksPanel {...componentData} />
            {afterBody.map((BodyComponent) => (
              <BodyComponent {...componentData} />
            ))}
          </div>
        </div>
        <div class="right sidebar" data-sidebar-mode={sidebars?.right ?? "fit"}>
          {right.map((BodyComponent) => (
            <BodyComponent {...componentData} />
          ))}
        </div>
        {footer.map((FooterComponent) => (
          <FooterComponent {...componentData} />
        ))}
        <ImageLightbox {...componentData} />
        <DatabaseEnhancements {...componentData} />
        <ComparePanel {...componentData} />
      </>
    )
  },
}
