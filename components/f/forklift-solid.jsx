import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/l/lwvznfbdu.css';
import '../../css/u/ujou-gylf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="lwvznfbdu"/><path class="ujou-gylf wm-a"/></g>`,
		"fallback": "withicons:forklift-solid",
	});
}

export default Component;
