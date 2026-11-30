import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l1hrwccpm.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/a/aru41egzy.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l1hrwccpm"/><path class="a8cyhwbdj"/><path class="aru41egzy"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-fold-duotone",
	});
}

export default Component;
