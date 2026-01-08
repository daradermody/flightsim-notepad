import {Checklist} from '../ChecklistRenderer.tsx'

export const a10Checklist: Checklist = {
  aircraft: 'A-10',
  sections: [
    {
      name: 'Pre-start',
      checklistItems: [
        {name: 'Battery', expectedState: 'On'},
        {name: 'Inverter', expectedState: 'Standby'},
        {name: 'Light test', expectedState: 'Performed'},
        {name: 'Oxygen test', expectedState: 'Performed'},
        {name: 'Fuel test', expectedState: 'Performed'},
      ]
    },
    {
      name: 'Start',
      checklistItems: [
        {name: 'APU start'},
        {name: 'APU generator', expectedState: 'On @100% RPM'},
        {name: 'CDU', expectedState: 'On'},
        {name: 'EGI', expectedState: 'On'},
        {name: 'Engine 1 start'},
        {name: 'Engine 1 stabilized', expectedState: '@56%'},
        {name: 'Engine 2 start'},
        {name: 'Engine 2 stabilized', expectedState: '@56%'},
        {name: 'APU generator', expectedState: 'Off'},
        {name: 'APU shutdown'},
      ]
    },
    {
      name: 'After start',
      checklistItems: [
        {name: 'Pitot heat', expectedState: 'On'},
        {name: 'Stby att indicator', expectedState: 'Uncaged'},
        {name: 'MFCDs', expectedState: 'On'},
        {name: 'CICU', expectedState: 'On'},
        {name: 'JTRS', expectedState: 'On'},
        {name: 'IFFCC', expectedState: 'Test'},
        {name: 'Preflight BIT', expectedState: 'Started'},
        {name: 'Load munitions'},

        {name: 'IFFCC', expectedState: 'On', separated: true},
        {name: 'Pitch and yaw SAS', expectedState: 'On'},
        {name: 'Trim', expectedState: 'Takeoff'},
        {name: 'DTS', expectedState: 'Load all'},

        {name: 'EGI', expectedState: 'T = 4.0 0.8', separated: true},
        {name: 'MFCD', expectedState: 'NAV'},
        {name: 'Steerpoint', expectedState: 'FLIGHT PLAN'},
        {name: 'MWS, JMR, RWR, DISP', expectedState: 'On'},
        {name: 'NWS', expectedState: 'On'},
        {name: 'Anti-skid', expectedState: 'On'},
        {name: 'EGI navigation mode', expectedState: 'Nav'},
        {name: 'EAC', expectedState: 'Armed'},
        {name: 'Ejection seat', expectedState: 'Armed'},
        {name: 'Caution panel', expectedState: 'Checked'},
        {name: 'HMCS', expectedState: 'On'},
      ]
    },
    {
      name: 'Takeoff',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Takeoff'},
        {name: 'NWS', expectedState: 'Disengaged @70kn'},
        {name: 'Rotate', expectedState: '@135kn'},
      ]
    }
  ]
}
