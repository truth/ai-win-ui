import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Image } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { NAV_ITEMS, NavTabId } from "../data/mockData.ts";

export interface GlassSidebarProps {
  theme: NexoraGlassTheme;
  activeTab: NavTabId;
  onSelectTab: (id: NavTabId) => void;
}

export function GlassSidebar({
  theme,
  activeTab,
  onSelectTab,
}: GlassSidebarProps) {
  return (
    <Panel
      direction="column"
      width={162}
      minWidth={162}
      flexShrink={0}
      background={theme.sidebarBg}
      backdropBlur={theme.sidebarBlur}
      borderColor={theme.sidebarBorder}
      border={{ left: 0, top: 0, right: 1, bottom: 0 }}
      cornerRadius={18}
      padding={{ left: 12, top: 18, right: 12, bottom: 16 }}
      spacing={14}
      alignItems="stretch"
      justifyContent="space-between"
    >
      {/* Top: Brand + Navigation */}
      <Panel direction="column" padding={0} spacing={16} alignItems="stretch">
        {/* Draggable Brand Header */}
        <Panel
          direction="row"
          height={34}
          padding={{ left: 6, top: 0, right: 6, bottom: 0 }}
          spacing={10}
          alignItems="center"
          hitTest="caption"
        >
          <Panel
            direction="row"
            width={28}
            minWidth={28}
            height={28}
            cornerRadius={9}
            gradientStart="#4B7CF5"
            gradientEnd="#8B5CF6"
            gradientAngle={135}
            padding={0}
            alignItems="center"
            justifyContent="center"
          >
            <Icon name="layers" size={15} color="#FFFFFF" strokeWidth={2.0} />
          </Panel>
          <Label
            text="Nexora"
            fontSize={16}
            bold={true}
            color={theme.titleText}
            verticalAlign="center"
          />
        </Panel>

        {/* Navigation Items */}
        <Panel direction="column" padding={0} spacing={4} alignItems="stretch">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <Panel
                key={item.id}
                direction="row"
                height={34}
                padding={{ left: 12, top: 0, right: 10, bottom: 0 }}
                spacing={10}
                cornerRadius={10}
                background={isActive ? theme.navActiveBg : "transparent"}
                borderColor={isActive ? theme.navActiveBorder : "transparent"}
                border={{ left: isActive ? 1 : 0, top: isActive ? 1 : 0, right: isActive ? 1 : 0, bottom: isActive ? 1 : 0 }}
                shadowBlur={isActive ? 8 : 0}
                shadowOffsetY={isActive ? 2 : 0}
                shadowColor="#4B7CF526"
                alignItems="center"
                onClick={() => onSelectTab(item.id)}
              >
                <Icon
                  name={item.icon}
                  size={15}
                  color={isActive ? theme.brandBlue : theme.navMutedText}
                  strokeWidth={1.8}
                />
                <Label
                  text={item.label}
                  fontSize={12.5}
                  bold={isActive}
                  color={isActive ? theme.navActiveText : theme.navText}
                  verticalAlign="center"
                />
              </Panel>
            );
          })}
        </Panel>
      </Panel>

      {/* Bottom: 3D Glass Planet Orb & Tagline */}
      <Panel
        direction="column"
        padding={{ left: 4, top: 8, right: 4, bottom: 4 }}
        spacing={6}
        alignItems="center"
      >
        <Image
          src="images/nexora_orb.png"
          width={68}
          height={68}
          cornerRadius={34}
          stretch="uniformToFill"
        />
        <Label
          text="让数据驱动业务增长"
          fontSize={10.5}
          bold={true}
          color={theme.bodyText}
          horizontalAlign="center"
        />
        <Label
          text="Better Data Brighter Business"
          fontSize={8.5}
          color={theme.mutedText}
          horizontalAlign="center"
        />
      </Panel>
    </Panel>
  );
}

