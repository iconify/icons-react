import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/j5rqxbc6w.css';
import '../../css/w/wliyhzb9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="j5rqxbc6w"/><path class="wliyhzb9b wm-a"/></g>`,
		"fallback": "withicons:blinds-solid",
	});
}

export default Component;
