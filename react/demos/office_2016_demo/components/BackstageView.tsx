import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Button, Divider } from "../../../runtime/index.ts";
import { OFFICE_THEMES, OfficeTheme, OfficeThemeId } from "../theme.ts";
import { BACKSTAGE_MENU, DOCUMENT_TEMPLATES } from "../data/documentData.ts";

export interface BackstageViewProps {
  theme: OfficeTheme;
  activeSection: string;
  documentTitle: string;
  wordCount: number;
  paragraphCount: number;
  dirty: boolean;
  onSelectSection: (section: string) => void;
  onSelectTheme: (id: OfficeThemeId) => void;
  onNewFromTemplate: (templateId: string) => void;
  onSave: () => void;
  onCloseBackstage: () => void;
}

export function BackstageView({
  theme,
  activeSection,
  documentTitle,
  wordCount,
  paragraphCount,
  dirty,
  onSelectSection,
  onSelectTheme,
  onNewFromTemplate,
  onSave,
  onCloseBackstage,
}: BackstageViewProps) {
  return (
    <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
      {/* Left Backstage Navigation Rail */}
      <Panel
        direction="column"
        width={186}
        background={theme.backstageNavBg}
        padding={{ left: 0, top: 14, right: 0, bottom: 16 }}
        spacing={2}
        alignItems="stretch"
      >
        <Panel
          direction="row"
          height={42}
          padding={{ left: 18, top: 0, right: 12, bottom: 0 }}
          spacing={10}
          alignItems="center"
          onClick={onCloseBackstage}
        >
          <Icon name="chevron-left" size={16} color={theme.backstageNavText} />
          <Label text="Back to Document" fontSize={12} color={theme.backstageNavText} />
        </Panel>

        <Divider
          thickness={1}
          color={theme.backstageNavHover}
          margin={{ left: 16, top: 4, right: 16, bottom: 6 }}
        />

        {BACKSTAGE_MENU.map((item) => {
          const isActive = item.id === activeSection;
          return (
            <Panel
              key={item.id}
              direction="row"
              height={38}
              padding={{ left: 22, top: 0, right: 14, bottom: 0 }}
              background={isActive ? theme.backstageNavActive : "transparent"}
              alignItems="center"
              onClick={() => {
                if (item.id === "save") {
                  onSave();
                } else {
                  onSelectSection(item.id);
                }
              }}
            >
              <Label
                text={item.label}
                fontSize={13}
                bold={isActive}
                color={theme.backstageNavText}
              />
            </Panel>
          );
        })}
      </Panel>

      {/* Right Backstage Detail Surface */}
      <Panel
        direction="column"
        flexGrow={1}
        flexBasis={0}
        background={theme.backstageContentBg}
        padding={{ left: 32, top: 26, right: 32, bottom: 24 }}
        spacing={18}
        alignItems="stretch"
      >
        <Panel direction="row" padding={0} alignItems="center" justifyContent="space-between">
          <Label
            text={
              activeSection === "new"
                ? "New"
                : activeSection === "account"
                ? "Account"
                : activeSection === "print"
                ? "Print"
                : activeSection === "open"
                ? "Open"
                : "Info"
            }
            fontSize={24}
            color={theme.backstageText}
          />
          <Button
            text="Close Backstage"
            fontSize={11}
            background={theme.accentColor}
            color="#FFFFFF"
            borderColor={theme.accentColor}
            cornerRadius={2}
            onClick={onCloseBackstage}
          />
        </Panel>

        {activeSection === "new" ? (
          <Panel direction="row" padding={0} spacing={14} alignItems="stretch">
            {DOCUMENT_TEMPLATES.map((tpl) => (
              <Panel
                key={tpl.id}
                direction="column"
                width={190}
                height={176}
                background={theme.backstageCardBg}
                borderColor={theme.backstageCardBorder}
                border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                padding={14}
                spacing={8}
                onClick={() => onNewFromTemplate(tpl.id)}
              >
                <Panel
                  direction="column"
                  flexGrow={1}
                  flexBasis={0}
                  background="#FAFAFA"
                  borderColor="#E2E2E2"
                  border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                  padding={10}
                  spacing={4}
                >
                  <Panel height={6} width={72} background={tpl.accent} padding={0} />
                  <Panel height={4} width={110} background="#D4D4D4" padding={0} />
                  <Panel height={4} width={96} background="#E0E0E0" padding={0} />
                  <Panel height={4} width={104} background="#E0E0E0" padding={0} />
                </Panel>
                <Label text={tpl.title} fontSize={12} bold={true} color={theme.backstageText} />
                <Label text={tpl.subtitle} fontSize={10} color={theme.backstageMutedText} />
              </Panel>
            ))}
          </Panel>
        ) : activeSection === "account" ? (
          <Panel
            direction="column"
            background={theme.backstageCardBg}
            borderColor={theme.backstageCardBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            padding={20}
            spacing={14}
          >
            <Label text="Office Theme" fontSize={14} bold={true} color={theme.backstageText} />
            <Label
              text="Choose the official Office 2016 visual theme applied across the title bar, ribbon, and status bar."
              fontSize={11}
              color={theme.backstageMutedText}
            />
            <Panel direction="row" padding={0} spacing={10} alignItems="center">
              {(["colorful", "white", "darkGray"] as OfficeThemeId[]).map((tid) => {
                const t = OFFICE_THEMES[tid];
                const isSelected = theme.id === tid;
                return (
                  <Panel
                    key={tid}
                    direction="row"
                    height={36}
                    padding={{ left: 14, top: 0, right: 14, bottom: 0 }}
                    spacing={8}
                    background={isSelected ? theme.accentSoftBg : theme.backstageCardBg}
                    borderColor={isSelected ? theme.accentColor : theme.backstageCardBorder}
                    border={{
                      left: isSelected ? 2 : 1,
                      top: isSelected ? 2 : 1,
                      right: isSelected ? 2 : 1,
                      bottom: isSelected ? 2 : 1,
                    }}
                    alignItems="center"
                    onClick={() => onSelectTheme(tid)}
                  >
                    <Panel
                      width={14}
                      height={14}
                      background={t.titleBarBg}
                      borderColor="#999999"
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      padding={0}
                    />
                    <Label text={t.label} fontSize={12} bold={isSelected} color={theme.backstageText} />
                  </Panel>
                );
              })}
            </Panel>
          </Panel>
        ) : (
          <Panel direction="row" padding={0} spacing={18} alignItems="stretch">
            <Panel
              direction="column"
              flexGrow={1}
              flexBasis={0}
              background={theme.backstageCardBg}
              borderColor={theme.backstageCardBorder}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              padding={20}
              spacing={10}
            >
              <Label text={documentTitle} fontSize={16} bold={true} color={theme.backstageText} />
              <Label
                text={dirty ? "Status: Modified (unsaved changes)" : "Status: Saved locally"}
                fontSize={11}
                color={theme.backstageMutedText}
              />
              <Divider
                thickness={1}
                color={theme.backstageCardBorder}
                margin={{ left: 0, top: 4, right: 0, bottom: 4 }}
              />
              <Label text={`Words: ${wordCount}`} fontSize={12} color={theme.backstageText} />
              <Label text={`Paragraphs: ${paragraphCount}`} fontSize={12} color={theme.backstageText} />
              <Label text={`Active Theme: ${theme.label} (Office 2016)`} fontSize={12} color={theme.backstageText} />
            </Panel>

            <Panel
              direction="column"
              width={240}
              background={theme.backstageCardBg}
              borderColor={theme.backstageCardBorder}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              padding={20}
              spacing={10}
            >
              <Label text="Quick Actions" fontSize={13} bold={true} color={theme.backstageText} />
              <Button
                text="Save Document"
                fontSize={11}
                background={theme.accentColor}
                color="#FFFFFF"
                borderColor={theme.accentColor}
                cornerRadius={2}
                onClick={onSave}
              />
              <Button
                text="Change Office Theme"
                fontSize={11}
                background={theme.backstageCardBg}
                color={theme.backstageText}
                borderColor={theme.backstageCardBorder}
                cornerRadius={2}
                onClick={() => onSelectSection("account")}
              />
            </Panel>
          </Panel>
        )}
      </Panel>
    </Panel>
  );
}
