import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gd8_g9blg.css';
import '../../css/l/l2h7nlbte.css';
import '../../css/j/j5vj5ejje.css';
import '../../css/d/di9fpubjq.css';
import '../../css/m/mp3oaccyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gd8_g9blg wm-shadow"/><path class="l2h7nlbte wm-shadow"/><path class="j5vj5ejje"/><path class="di9fpubjq"/><path class="mp3oaccyk"/></g>`,
		"fallback": "withicons-brutal:avocado",
	});
}

export default Component;
