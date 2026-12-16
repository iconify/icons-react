import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/bayoilb3x.css';
import '../../css/h/htz8fobdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="bayoilb3x"/><path class="htz8fobdx wm-s"/></g>`,
		"fallback": "withicons:ticket-check-solid",
	});
}

export default Component;
