import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/nmx9y29wu.css';
import '../../css/y/yorj_9biy.css';
import '../../css/b/bo07ghbca.css';
import '../../css/h/hjs_0dydc.css';
import '../../css/n/na73qvbop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="nmx9y29wu wm-shadow"/><path class="wm-shadow yorj_9biy"/><path class="bo07ghbca"/><path class="hjs_0dydc"/><path class="na73qvbop"/></g>`,
		"fallback": "withicons-brutal:container",
	});
}

export default Component;
