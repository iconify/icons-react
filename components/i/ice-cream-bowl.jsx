import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qn71jswds.css';
import '../../css/o/od2fxjbkx.css';
import '../../css/g/gfztokb1a.css';
import '../../css/l/lvob21v3z.css';
import '../../css/m/m1ibr8prk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qn71jswds wm-shadow"/><path class="od2fxjbkx wm-shadow"/><path class="gfztokb1a"/><path class="lvob21v3z"/><path class="m1ibr8prk"/></g>`,
		"fallback": "withicons-brutal:ice-cream-bowl",
	});
}

export default Component;
