import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/obavkqb6d.css';
import '../../css/l/l__ffqbyv.css';
import '../../css/c/c1hx6wb2h.css';
import '../../css/u/u40er6bba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><g class="obavkqb6d"><path class="l__ffqbyv"/><path class="c1hx6wb2h"/></g><path class="u40er6bba"/></g>`,
		"fallback": "fmicon:location-add-twotone",
	});
}

export default Component;
