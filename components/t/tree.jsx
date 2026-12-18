import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j7_rg-b0j.css';
import '../../css/y/y62ssqtgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="j7_rg-b0j"/><path class="y62ssqtgm"/></g>`,
		"fallback": "biskit:tree",
	});
}

export default Component;
