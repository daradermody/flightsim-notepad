import {Checklist} from '../ChecklistRenderer.tsx'

export const a380Checklist: Checklist = {
  aircraft: 'A380',
  sections: [
    {
      name: 'Power',
      checklistItems: [
        {name: 'Engines', expectedState: 'Off'},
        {name: 'Engine start', expectedState: 'Norm'},
        {name: 'Wipers', expectedState: 'Off'},
        {name: 'Batteries', expectedState: 'On (4)'},
        {name: 'Ext power', expectedState: 'On (2, 3, 1, 4)'},
        {name: 'Cockpit lighting'},
        {name: 'Boarding'},
        {name: 'ECAM recall', expectedState: '3 secs', separated: true},
        {name: 'Fire tests'},
        {name: 'APU', expectedState: 'On'},
      ]
    },
    {
      name: 'Overhead panel',
      checklistItems: [
        {name: 'Normal checks'}
      ]
    },
    {
      name: 'Main instrument panel',
      checklistItems: [
        {name: 'SWITCHING selectors', expectedState: 'Norm'},
        {name: 'ISIS'},
        {name: 'L/G gravity'},
        {name: 'Accumulator pressure', expectedState: 'Checked'},
        {name: 'Anti-skid', expectedState: 'On'},
      ]
    },
    {
      name: 'Pedestal',
      checklistItems: [
        {name: 'Parking brake'},
        {name: 'Engines', expectedState: 'Off and idle'}
      ]
    },
    {
      name: 'FMS',
      checklistItems: [
        {name: 'ATIS'},
        {name: 'Clearance'},
        {name: 'DATA/STATUS'},
        {name: 'INIT'},
        {name: 'Departure and arrival'},
        {name: 'Fuel and payload'},
        {name: 'PERF'},
      ]
    },
    {
      name: 'Glareshield',
      checklistItems: [
        {name: 'Baro ref and crossscheck'},
        {name: 'EFIS options'},
        {name: 'FD, etc.'},
      ]
    },
    {
      name: 'Takeoff briefing',
      checklistItems: [
        {name: 'Threats (weather, traffic)'},
        {name: 'Route check (distance)'},
        {name: 'Instrument crosscheck (baro ref, alt)'},
        {name: 'Takeoff (runway, flex, flaps)'},
        {name: 'Emergency (V1)'},
        {name: 'Taxi (gate, pushback, route, hotspots)'},
        {name: 'SID brief (name, TA, MSA, constraints)'},
      ]
    },
    {
      name: 'Loadsheet',
      checklistItems: [
        {name: 'Final loadsheet check'},
        {name: 'Fuel check'},
      ]
    },
    {
      name: 'Pushback',
      checklistItems: [
        {name: 'Ext power', expectedState: 'Disconnect'},
        {
          name: 'Before start CL to the line',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Cockpit prep</div><div>Complete</div>
              <div>Fuel quantity</div><div>___ T</div>
              <div>TO data</div><div>Set</div>
              <div>Altimeter</div><div>Set</div>
              <div>Signs</div><div>On</div>
            </div>
          )
        },
        {name: 'Pushback clearance'},
        {name: 'Windows and doors', expectedState: 'Closed'},
        {name: 'Slides', expectedState: 'Armed'},
        {name: 'Beacon', expectedState: 'On'},
        {
          name: 'Before start checklist',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Windows and doors</div><div>Closed</div>
              <div>Beacon</div><div>On</div>
            </div>
          )
        },
        {name: 'GSX prepare for pushback', expectedState: 'expected'},
        {name: 'N/W disconnect', expectedState: 'Checked'},
        {name: 'Transponder', expectedState: 'Auto'},
        {name: 'Engines', expectedState: 'start'},
        {name: 'Ignition selector', expectedState: 'Norm', separated: true},
        {name: 'APU', expectedState: 'Off'},
        {name: 'Flaps, GS, RTO, trim (2)'},
        {name: 'Flight controls', expectedState: 'Checked'},
        {name: 'N/W disconnect', expectedState: 'Checked'},
        {
          name: 'After start CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Anti-ice</div><div>As required</div>
              <div>Flight controls</div><div>Checked</div>
              <div>Trim</div><div>Set</div>
              <div>Ground equipment</div><div>Clear</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Taxi',
      checklistItems: [
        {name: 'Taxi lights (2)', expectedState: 'On'},
        {name: 'Brake', expectedState: 'Checked'},
        {name: 'TO config'},
        {name: 'ECAM', expectedState: 'No blue'},
        {name: 'MFD takeoff config'},
        {name: 'Notify cabin'},
        {
          name: 'Before takeoff CL to the line',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>V-speeds and flex temp</div><div>Checked</div>
              <div>Signs</div><div>On</div>
              <div>Spoilers</div><div>Armed</div>
              <div>Flaps</div><div>TO</div>
              <div>Auto-brake</div><div>RTO</div>
              <div>TO config</div><div>Normal</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Before takeoff',
      checklistItems: [
        {name: 'TO lights (3)', expectedState: 'On'},
        {name: 'Transponder', expectedState: 'TA/RA'},
        {name: 'ECAM', expectedState: 'No blue'},
        {name: 'Packs as required'},
        {
          name: 'Before takeoff CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Cabin crew</div><div>Ready</div>
              <div>Pack 1+2</div><div>As required</div>
              <div>Exterior lights</div><div>Set</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Climb',
      checklistItems: [
        {name: 'Gear lights (2)', expectedState: 'Off'},
        {name: 'Speedbrakes', expectedState: 'Disarmed'},
        {name: 'Packs', expectedState: 'On', separated: true},
        {name: 'Anti-ice', expectedState: 'As required'},
        {
          name: 'Climb CL to the line',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Landing gear</div><div>Up</div>
              <div>Flaps</div><div>Up</div>
              <div>Pack 1+2</div><div>On</div>
              <div>APU master</div><div>Off</div>
            </div>
          )
        },
      ]
    },
    {
      name: '10,000 feet and trans alt',
      checklistItems: [
        {name: 'Baro ref', expectedState: 'STD'},
        {name: 'Landing lights', expectedState: 'Off', separated: true},
        {name: 'Seat belts', expectedState: 'Off'},
        {
          name: 'Climb CL',
          separated: true,
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Landing lights</div><div>Off</div>
              <div>Altimeter</div><div>STD</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Descent',
      checklistItems: [
        {name: 'Landing elevation', expectedState: 'Checked'},
        {name: 'ATIS', expectedState: 'Fetched'},
        {name: 'Baro ref', expectedState: 'Preset'},
        {name: 'Approach data'},
        {name: 'BTV', expectedState: 'Set'},
      ]
    },
    {
      name: 'Landing briefing',
      checklistItems: [
        {name: 'Threats'},
        {name: 'Weather'},
        {name: 'Descent (TL, QNH, MSA, alt, STAR, terrain)'},
        {name: 'Approach (runway, name, freq, course, contraints, minimums, IAF and path, GA)'},
        {name: 'Landing (fuel, runway length, exit, brake)'},
        {name: 'Taxi (route, gate)'},
      ]
    },
    {
      name: 'Transition altitude and 10,000 feet',
      checklistItems: [
        {name: 'Landing lights', expectedState: 'On'},
        {name: 'Seat belts', expectedState: 'On'},
        {name: 'CSTR and LS', expectedState: 'On'},
        {name: 'Minima', expectedState: 'Set'},
        {name: 'Baro ref', expectedState: 'Set'},
        {
          name: 'Approach CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Cabin crew</div><div>Advised</div>
              <div>Landing data</div><div>Set</div>
              <div>Auto-brake</div><div>Set</div>
              <div>ECAM status</div><div>Normal</div>
              <div>Altimeter</div><div>Set</div>
              <div>Landing lights</div><div>On</div>
              <div>Minima</div><div>Set</div>
              <div>Seat belts</div><div>On</div>
            </div>
          )
        },
        {name: 'Anti-ice', expectedState: 'As required', separated: true},
      ]
    },
    {
      name: 'Approach',
      checklistItems: [
        {name: 'Engine', expectedState: 'IGN if wet'},
        {name: 'Approach phase', expectedState: 'Active'},
        {name: 'Flaps', expectedState: 'Down'},
        {name: 'Gear', expectedState: 'Down'},
        {name: 'Gear lights (2)', expectedState: 'On'},
        {name: 'Approach', expectedState: 'Active', separated: true},
        {name: 'Speedbrakes', expectedState: 'Armed'},
        {name: 'Altimeter  missed alt'},
        {name: 'ECAM', expectedState: 'No blue'},
        {
          name: 'Landing CL',
          separated: true,
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>A/THR</div><div>As required</div>
              <div>Signs</div><div>On</div>
              <div>Landing gear</div><div>Down</div>
              <div>Flaps</div><div>Landing</div>
              <div>Speedbrakes</div><div>Armed</div>
            </div>
          )
        },
        {name: 'Speedbrake, auto-brake, MAX REV', expectedState: 'Checked', separated: true},
      ]
    },
    {
      name: 'After landing',
      checklistItems: [
        {name: 'Speedbrake', expectedState: 'Disarmed'},
        {name: 'Flaps', expectedState: 'Up'},
        {name: 'Ext lights (3)', expectedState: 'Off'},
        {name: 'APU', expectedState: 'Start', separated: true},
        {name: 'Brake temp', expectedState: 'Checked (<500°C)'},
        {
          name: 'After landing CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Exterior lights</div><div>Set</div>
              <div>Speedbrakes</div><div>Disarmed</div>
              <div>Flaps</div><div>Up</div>
              <div>APU</div><div>Start</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Parking',
      checklistItems: [
        {name: 'Taxi lights', expectedState: 'Off'},
        {name: 'APU bleed', expectedState: 'On', separated: true},
        {name: 'Engines', expectedState: 'Off'},
        {name: 'Seat belts', expectedState: 'Off'},
        {name: 'Slides', expectedState: 'Disarmed'},
        {name: 'Beacon', expectedState: 'Off'},
        {name: 'Pumps', expectedState: 'Off'},
        {name: 'Fuel', expectedState: 'Checked'},
        {
          name: 'Parking CL',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>Parking brake</div><div>Set</div>
              <div>Exterior lights</div><div>As required</div>
              <div>APU bleed</div><div>On</div>
              <div>Engines</div><div>Off</div>
              <div>Fuel pumps</div><div>Off</div>
              <div>Seat belts</div><div>Off</div>
            </div>
          )
        },
      ]
    },
    {
      name: 'Securing',
      checklistItems: [
        {name: 'Overhead', expectedState: 'Reset'},
        {name: 'APU', expectedState: 'Off'},
        {name: 'Ext power', expectedState: 'Off'},
        {name: 'Batteries', expectedState: 'Off'},
        {
          name: 'Securing checklist',
          hoverContent: (
            <div style={{display: 'grid', gridTemplateColumns: 'auto auto', gap: '0 26px', justifyContent: 'space-between'}}>
              <div>ADIRS</div><div>Set</div>
              <div>Oxygen</div><div>Off</div>
              <div>APU bleed</div><div>Off</div>
              <div>Emergency lights</div><div>Off</div>
              <div>Signs</div><div>Off</div>
              <div>APU</div><div>Off</div>
              <div>External power</div><div>Off</div>
              <div>Batteries</div><div>Off</div>
            </div>
          )
        },
      ]
    },
  ]
}
