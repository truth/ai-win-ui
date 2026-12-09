import { createElement, windowAction } from "../../../runtime/index.ts";
import { Panel, Label, Icon, TextInput, Image } from "../../../runtime/index.ts";
import { NexoraGlassTheme, GlassMode } from "../theme.ts";

export interface HeaderBreadcrumb {
  parentLabel: string;
  currentLabel: string;
  onBack: () => void;
}

export interface GlassHeaderProps {
  theme: NexoraGlassTheme;
  glassMode: GlassMode;
  pageTitle: string;
  subtitle: string;
  breadcrumb?: HeaderBreadcrumb;
  searchText: string;
  onSearchChange: (val: string) => void;
  onToggleGlassMode: () => void;
  onBellClick: () => void;
}

export function GlassHeader({
  theme,
  glassMode,
  pageTitle,
  subtitle,
  breadcrumb,
  searchText,
  onSearchChange,
  onToggleGlassMode,
  onBellClick,
}: GlassHeaderProps) {
  return (
    <Panel
      direction="row"
      height={breadcrumb ? 42 : 52}
      padding={{ left: 2, top: 0, right: 2, bottom: 0 }}
      spacing={10}
      alignItems="center"
      justifyContent="space-between"
      hitTest="caption"
    >
      {/* Left: Breadcrumb OR Page Title & Welcome */}
      {breadcrumb ? (
        <Panel
          direction="row"
          width={256}
          minWidth={256}
          flexShrink={0}
          height={36}
          padding={0}
          spacing={10}
          alignItems="center"
          hitTest="caption"
        >
          <Panel
            direction="row"
            width={66}
            minWidth={66}
            height={28}
            background={theme.pillBg}
            borderColor={theme.pillBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            cornerRadius={14}
            padding={{ left: 10, top: 0, right: 10, bottom: 0 }}
            spacing={4}
            alignItems="center"
            justifyContent="center"
            hitTest="client"
            onClick={breadcrumb.onBack}
          >
            <Icon name="arrow-left" size={11} color={theme.brandBlue} strokeWidth={2.0} />
            <Label text="返回" fontSize={10.5} bold={true} color={theme.brandBlue} verticalAlign="center" />
          </Panel>
          <Panel direction="row" padding={0} spacing={5} alignItems="center" hitTest="caption">
            <Label text={breadcrumb.parentLabel} fontSize={11} color={theme.mutedText} verticalAlign="center" />
            <Label text="/" fontSize={11} color={theme.subtleText} verticalAlign="center" />
            <Label text={breadcrumb.currentLabel} fontSize={11} bold={true} color={theme.bodyText} verticalAlign="center" />
          </Panel>
        </Panel>
      ) : (
        <Panel
          direction="column"
          width={256}
          minWidth={256}
          flexShrink={0}
          height={48}
          padding={0}
          spacing={2}
          justifyContent="center"
          hitTest="caption"
        >
          <Label text={pageTitle} fontSize={19} bold={true} color={theme.titleText} />
          <Label text={subtitle} fontSize={10.5} color={theme.mutedText} />
        </Panel>
      )}

      {/* Center Flexible Drag Space + Frosted Search Pill */}
      <Panel
        direction="row"
        flexGrow={1}
        flexBasis={0}
        height={48}
        padding={0}
        alignItems="center"
        justifyContent="end"
        hitTest="caption"
      >
        <Panel
          direction="row"
          width={236}
          minWidth={236}
          height={34}
          background={theme.pillBg}
          borderColor={theme.pillBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={17}
          padding={{ left: 12, top: 0, right: 10, bottom: 0 }}
          spacing={8}
          alignItems="center"
          hitTest="client"
        >
          <Icon name="search" size={13} color={theme.mutedText} strokeWidth={1.8} />
          <TextInput
            flexGrow={1}
            flexBasis={0}
            height={24}
            text={searchText}
            placeholder="搜索功能、用户或订单..."
            placeholderColor={theme.subtleText}
            background="transparent"
            borderColor="transparent"
            focusBorderColor="transparent"
            color={theme.bodyText}
            fontSize={11}
            onTextChanged={onSearchChange}
          />
        </Panel>
      </Panel>

      {/* Right: Glass Mode Toggle, Notification, Profile Pill & Window Controls */}
      <Panel
        direction="row"
        width={370}
        minWidth={370}
        flexShrink={0}
        height={48}
        padding={0}
        spacing={8}
        alignItems="center"
        justifyContent="end"
        hitTest="client"
      >
        {/* One-Click Glass Mode Toggle */}
        <Panel
          direction="row"
          width={102}
          minWidth={102}
          height={32}
          background={glassMode === "acrylic" ? "#4B7CF528" : theme.pillBg}
          borderColor={glassMode === "acrylic" ? theme.brandBlue : theme.pillBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={16}
          padding={{ left: 10, top: 0, right: 10, bottom: 0 }}
          spacing={5}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={onToggleGlassMode}
        >
          <Icon name="sparkles" size={12} color={theme.brandBlue} strokeWidth={1.8} />
          <Label
            text={theme.modeLabel}
            fontSize={10.5}
            bold={true}
            color={theme.brandBlue}
            verticalAlign="center"
          />
        </Panel>

        {/* Notification Bell with Red Dot */}
        <Panel
          direction="row"
          width={34}
          minWidth={34}
          height={34}
          background={theme.pillBg}
          borderColor={theme.pillBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={17}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={onBellClick}
        >
          <Icon name="bell" size={14} color={theme.bodyText} strokeWidth={1.8} />
        </Panel>

        {/* Alex Chen Profile Pill */}
        <Panel
          direction="row"
          width={126}
          minWidth={126}
          height={36}
          background={theme.pillBg}
          borderColor={theme.pillBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={18}
          padding={{ left: 5, top: 0, right: 8, bottom: 0 }}
          spacing={7}
          alignItems="center"
          hitTest="client"
        >
          <Image
            src="images/avatar_alex.png"
            width={26}
            height={26}
            cornerRadius={13}
            stretch="uniformToFill"
          />
          <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={0} justifyContent="center">
            <Label text="Alex Chen" fontSize={11} bold={true} color={theme.titleText} />
            <Label text="产品总监" fontSize={9} color={theme.mutedText} />
          </Panel>
          <Icon name="chevron-down" size={10} color={theme.mutedText} />
        </Panel>

        {/* Compact Frameless Window Controls */}
        <Panel
          direction="row"
          width={84}
          minWidth={84}
          height={32}
          padding={0}
          spacing={4}
          alignItems="center"
          justifyContent="end"
          hitTest="client"
        >
          <Panel
            direction="row"
            width={24}
            minWidth={24}
            height={24}
            cornerRadius={12}
            background={theme.controlBg}
            borderColor={theme.controlBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            padding={0}
            alignItems="center"
            justifyContent="center"
            hitTest="client"
            onClick={() => windowAction("minimize")}
          >
            <Icon name="minus" size={10} color={theme.bodyText} strokeWidth={1.8} />
          </Panel>
          <Panel
            direction="row"
            width={24}
            minWidth={24}
            height={24}
            cornerRadius={12}
            background={theme.controlBg}
            borderColor={theme.controlBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            padding={0}
            alignItems="center"
            justifyContent="center"
            hitTest="client"
            onClick={() => windowAction("maximize")}
          >
            <Icon name="square" size={9} color={theme.bodyText} strokeWidth={1.7} />
          </Panel>
          <Panel
            direction="row"
            width={24}
            minWidth={24}
            height={24}
            cornerRadius={12}
            background="#FEE2E2CC"
            borderColor="#FECACAEE"
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            padding={0}
            alignItems="center"
            justifyContent="center"
            hitTest="client"
            onClick={() => windowAction("close")}
          >
            <Icon name="x" size={10} color="#DC2626" strokeWidth={1.9} />
          </Panel>
        </Panel>
      </Panel>
    </Panel>
  );
}

