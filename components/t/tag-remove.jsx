import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/i1wo1ab4u.css';
import '../../css/j/j06awobqi.css';
import '../../css/x/xraunw90m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="i1wo1ab4u"/><path class="j06awobqi"/><path class="xraunw90m"/></g>`,
		"fallback": "biskit:tag-remove",
	});
}

export default Component;
