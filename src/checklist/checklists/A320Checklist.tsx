import {Checklist} from '../ChecklistRenderer.tsx'

export const a320Checklist: Checklist = {
  aircraft: 'A320',
  sections: [
    {
      name: 'Power',
      checklistItems: [
        {name: 'Lever', expectedState: 'Checked'},
        {name: 'Wipers', expectedState: 'Off'},
        {name: 'Batteries', expectedState: 'On'},
        {name: 'Batteries', expectedState: '>25.5'},
        {name: 'Ext power', expectedState: 'On'},
      ]
    },
    {
      name: 'Overhead panel',
      checklistItems: [
        {name: 'Normal checks'},
      ]
    },
    {
      name: 'Pedestal and console',
      checklistItems: [
        {name: 'Multiscan and GCS'},
        {name: 'Rudder trim', expectedState: 'Reset'},
        {name: 'Transponder', expectedState: 'Standby'},
        {name: 'Brake pressure'},
        {name: 'Oxygen, oil, hydrolics'},
        {name: 'ECAM recall'},
      ]
    },
    {
      name: 'Setup and startup',
      checklistItems: [
        {name: 'APU', expectedState: 'On'},
        {name: 'ATIS', expectedState: 'Fetched'},
        {name: 'Clearance', expectedState: 'Gained'},
        {name: 'APU bleed', expectedState: 'On'},
        {name: 'DIFSRIP'},
        {
          name: 'Cockpit preparation CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Gear pins & covers</div><div>Removed</div>
              <div>Fuel quantity</div><div>Checked</div>
              <div>Seat belts</div><div>On</div>
              <div>ADIRS</div><div>Nav</div>
              <div>Baro ref</div><div>Set</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Departure briefing',
      checklistItems: [
        {name: 'Runway, SID, constraints'},
        {name: 'First cleared altitude'},
        {name: 'Terrain'},
        {name: 'Minimum safe altitude'},
        {name: 'Fuel and extra time'},
        {name: 'Weather and NOTAMS'},
        {name: 'Anticipated taxi route'}
      ]
    },
    {
      name: 'Pushback and taxi',
      checklistItems: [
        {name: 'Doors', expectedState: 'Closed'},
        {name: 'External power', expectedState: 'Off'},
        {name: 'Brakes', expectedState: 'Set'},
        {name: 'Beacon', expectedState: 'On'},
        {
          name: 'Before start CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Parking brake</div><div>Set</div>
              <div>TO speeds</div><div>Set (both)</div>
              <div>Windows and doors</div><div>Closed</div>
              <div>Beacon</div><div>On</div>
            </div>
          )
        },
        {name: 'Pushback and start'},
        {name: 'Flaps, trim, brake, GS'},
        {name: 'Engine mode', expectedState: 'Norm'},
        {
          name: 'After start CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Anti-ice</div><div>As required</div>
              <div>ECAM status</div><div>Checked</div>
              <div>Pitch trim</div><div>Set</div>
              <div>Rudder trim</div><div>Neutral</div>
            </div>
          )
        },
        {name: 'APU', expectedState: 'Off'},
        {name: 'Flight controls', expectedState: 'Checked'},
        {
          name: 'Taxi CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Flight control</div><div>Checked</div>
              <div>Flaps</div><div>Set</div>
              <div>Engine mode</div><div>Set</div>
            </div>
          )
        },
        {name: 'Taxi lights (2)', expectedState: 'On'},
        {name: 'WX', expectedState: 'On', separated: true},
        {name: 'ECAM', expectedState: 'No blue'}
      ]
    },
    {
      name: 'Takeoff',
      checklistItems: [
        {name: 'TO lights (3)', expectedState: 'On'},
        {name: 'Transponder', expectedState: 'TA/RA'},
        {
          name: 'Line up CL',
          separated: true,
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>ECAM</div><div>TO no blue</div>
            </div>
          )
        },
        {name: 'Packs', expectedState: 'As required'},
        {name: 'Timer', expectedState: 'Started'},
        {name: 'FMA', expectedState: 'Checked'}
      ]
    },
    {
      name: 'Climb',
      checklistItems: [
        {name: 'Gear', expectedState: 'Up'},
        {name: 'Gear lights (2)', expectedState: 'Off'},
        {name: 'Speedbrakes', expectedState: 'Disarmed'},
        {name: 'Climb power', expectedState: 'Set', separated: true},
        {name: 'Packs', expectedState: 'On'},
        {name: 'Flaps', expectedState: 'Raised'},
        {name: 'Anti-ice', expectedState: 'As required'},
      ]
    },
    {
      name: 'Trans altitude and FL100',
      checklistItems: [
        {name: 'Barameter', expectedState: 'STD'},
        {name: 'Landing lights', expectedState: 'Off', separated: true},
        {name: 'Signs', expectedState: 'Off'},
        {name: 'CSTR', expectedState: 'Off'},
      ]
    },
    {
      name: 'Cruise',
      checklistItems: [
        {name: 'TCAS and WX', expectedState: 'Below'},
        {name: 'Fuel', expectedState: 'Check'},
      ]
    },
    {
      name: 'Descent',
      checklistItems: [
        {name: 'Landing elevation', expectedState: 'Checked'},
        {name: 'MCDU tophat flow'},
        {name: 'CSTR', expectedState: 'Active'},
      ]
    },
    {
      name: 'FL100 and trans altitude',
      checklistItems: [
        {name: 'Landing lights', expectedState: 'On'},
        {name: 'Signs', expectedState: 'On'},
        {name: 'Anti-ice', expectedState: 'As required'},
        {name: 'Barameter', expectedState: 'Local', separated: true},
      ]
    },
    {
      name: 'Approach',
      checklistItems: [
        {name: 'Anti-ice', expectedState: 'On if <10° and wet'},
        {name: 'Engine mode', expectedState: 'IGN if wet'},
        {name: 'LS', expectedState: 'Active'},
        {name: 'Auto brakes', expectedState: 'Set'},
        {name: 'Speedbrakes', expectedState: 'Armed'},
        {name: 'Approach phase', expectedState: 'Active'},
        {
          name: 'Approach CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Baro ref</div><div>Set</div>
              <div>Seat belts</div><div>On</div>
              <div>Minimum</div><div>Set</div>
              <div>Auto-brake</div><div>Set</div>
              <div>Engine mode</div><div>As required</div>
            </div>
          )
        },
        {name: 'Approach', expectedState: 'Active', separated: true},
        {name: 'Missed approach alt', expectedState: 'Set'},
        {name: 'Gear', expectedState: 'Down'},
        {name: 'Gear lights (2)', expectedState: 'On'},
        {
          name: 'Landing CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>ECAM</div><div>LDG no blue</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'After landing',
      checklistItems: [
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Speedbrakes', expectedState: 'Disarmed'},
        {name: 'Timer', expectedState: 'Started'},
        {name: 'Strobe', expectedState: 'Off', separated: true},
        {name: 'Landing lights', expectedState: 'Off'},
        {name: 'Nose light', expectedState: 'Taxi'},
        {name: 'Transponder', expectedState: 'Standby'},
        {name: 'WX', expectedState: 'Off', separated: true},
        {name: 'FD', expectedState: 'Off'},
        {name: 'APU', expectedState: 'Started'},
        {
          name: 'Landing CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Radar and pred WS</div><div>Off</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Transit shutdown',
      checklistItems: [
        {name: 'Gear lights (2)', expectedState: 'Off'},
        {name: 'APU bleed', expectedState: 'On'},
        {name: 'Engines', expectedState: 'Off'},
        {name: 'Fuel pumps', expectedState: 'Off'},
        {name: 'Beacon', expectedState: 'Off when N1<20%'},
        {name: 'Seatbelt signs', expectedState: 'Off'},
        {name: 'Cockpit door', expectedState: 'Unlocked'},
        {name: 'External power', expectedState: 'On'},
        {
          name: 'Parking CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Chocks</div><div>On</div>
              <div>Engines</div><div>Off</div>
              <div>Wing lights</div><div>Off</div>
              <div>Fuel pumps</div><div>Off</div>
            </div>
          )
        }
      ]
    },
    {
      name: 'Shutdown',
      checklistItems: [
        {name: 'Transponder', expectedState: '2000 and off'},
        {name: 'ADIRS', expectedState: 'Off'},
        {name: 'Signs', expectedState: 'Off'},
        {name: 'External lights', expectedState: 'Off'},
        {name: 'APU', expectedState: 'Off'},
        {name: 'Batteries', expectedState: 'Off'},
        {
          name: 'Securing CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Oxygen</div><div>Off</div>
              <div>Emergency exit lights</div><div>Off</div>
              <div>Batteries</div><div>Off</div>
            </div>
          )
        }
      ]
    }
  ]
}
