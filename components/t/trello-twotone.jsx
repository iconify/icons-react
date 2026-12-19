import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/finqymbdi.css';
import '../../css/p/p2x2_zbav.css';
import '../../css/h/hmu5qyblh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="finqymbdi"/><path class="p2x2_zbav"/><path class="hmu5qyblh"/></g>`,
		"fallback": "fmicon:trello-twotone",
	});
}

export default Component;
