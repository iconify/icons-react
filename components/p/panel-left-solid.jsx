import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/bxj2hsbgj.css';
import '../../css/m/m15iy2b8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="bxj2hsbgj"/><path class="m15iy2b8m wm-a"/></g>`,
		"fallback": "withicons:panel-left-solid",
	});
}

export default Component;
