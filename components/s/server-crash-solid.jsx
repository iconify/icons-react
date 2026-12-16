import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/wvtgwbbdj.css';
import '../../css/d/d930sacfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wvtgwbbdj"/><path class="d930sacfb wm-s"/></g>`,
		"fallback": "withicons:server-crash-solid",
	});
}

export default Component;
