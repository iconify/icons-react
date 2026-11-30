import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/ds82b8bqo.css';
import '../../css/t/ti6wvubrh.css';
import '../../css/h/hprujvbjf.css';
import '../../css/y/y8m2fyrdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ds82b8bqo"/><path class="ti6wvubrh"/><path class="hprujvbjf"/><path class="y8m2fyrdd"/></g>`,
		"fallback": "kineticons:exclamation-mark-duotone",
	});
}

export default Component;
