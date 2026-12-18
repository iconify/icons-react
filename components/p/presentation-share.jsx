import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebg58xbsc.css';
import '../../css/z/zy_gb-usq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.5" x2="21.5" y1="4" y2="4"/><path class="ebg58xbsc"/><path class="zy_gb-usq"/></g>`,
		"fallback": "nodo:presentation-share",
	});
}

export default Component;
