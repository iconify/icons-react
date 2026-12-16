import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/wornvhb1b.css';
import '../../css/p/pff2xgruh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wornvhb1b"/><path class="pff2xgruh wm-a"/></g>`,
		"fallback": "withicons:calendar-cog-solid",
	});
}

export default Component;
