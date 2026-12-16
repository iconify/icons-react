import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/v/vlcrf0bjd.css';
import '../../css/t/ta1l06bjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="vlcrf0bjd"/><path class="ta1l06bjj wm-a"/></g>`,
		"fallback": "withicons:drafting-compass-solid",
	});
}

export default Component;
