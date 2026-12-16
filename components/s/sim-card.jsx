import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/f69a3najm.css';
import '../../css/v/vwwo72b4x.css';
import '../../css/y/y2h_mzbom.css';
import '../../css/c/crjpcrb1q.css';
import '../../css/i/impp89blt.css';
import '../../css/h/h_z_aac7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="f69a3najm wm-shadow"/><path class="vwwo72b4x"/><path class="y2h_mzbom"/><path class="crjpcrb1q"/><path class="impp89blt"/><path class="h_z_aac7d"/></g>`,
		"fallback": "withicons-retro:sim-card",
	});
}

export default Component;
