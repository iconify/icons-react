import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tdxf1usut.css';
import '../../css/t/tnua3fb9t.css';
import '../../css/y/ya1p1d2um.css';
import '../../css/n/nwcioxr0g.css';
import '../../css/i/i29wlwm7w.css';
import '../../css/w/warjdsa_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tdxf1usut"/><path class="tnua3fb9t"/><line x1="12.5" x2="18" y1="12" y2="12"/><path class="ya1p1d2um"/><circle class="nwcioxr0g"/><circle class="i29wlwm7w"/><circle class="warjdsa_p"/></g>`,
		"fallback": "nodo:brain-circuit",
	});
}

export default Component;
