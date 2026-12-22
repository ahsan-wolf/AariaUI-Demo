import React, { useState } from 'react';

/**
 * ASP.NET Visible / Enabled for the gallery's simulated data controls (GridView, DataList, Repeater).
 * Two checkboxes plus a wrapper: not visible renders nothing, not enabled keeps the content on screen but inert
 * (form controls disabled through <fieldset disabled>, pointer events off, aria-disabled).
 * The real controllers expose the same pair as `controller.visible` / `controller.enabled`.
 */
export const VisibleEnabledScope: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => {
  const [visible, setVisible] = useState(true);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <div className="dx-demo-bar" data-testid={`${name}-toggles`}>
        <div className="dx-mode-group" style={{ gap: '16px' }}>
          <label style={{ fontSize: '13px' }}>
            <input type="checkbox" aria-label={`${name} visible`} checked={visible} onChange={(e) => setVisible(e.target.checked)} /> Visible
          </label>
          <label style={{ fontSize: '13px' }}>
            <input type="checkbox" aria-label={`${name} enabled`} checked={enabled} onChange={(e) => setEnabled(e.target.checked)} /> Enabled
          </label>
        </div>
      </div>
      {visible && (
        <fieldset
          disabled={!enabled}
          className={enabled ? undefined : 'aspNetDisabled'}
          aria-disabled={enabled ? undefined : true}
          data-testid={`${name}-scope`}
          style={{ border: 0, padding: 0, margin: 0, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 'inherit', ...(enabled ? {} : { opacity: 0.55, pointerEvents: 'none' }) }}
        >
          {children}
        </fieldset>
      )}
    </>
  );
};
