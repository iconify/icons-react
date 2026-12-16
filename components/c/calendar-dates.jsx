import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cf7nx1v6t.css';
import '../../css/m/m6joo21nb.css';
import '../../css/j/jrtgxzbcm.css';
import '../../css/j/j9x548b1l.css';
import '../../css/a/agbh7zajq.css';
import '../../css/n/n9942h1mh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="cf7nx1v6t wm-shadow"/><path class="m6joo21nb"/><path class="jrtgxzbcm"/><path class="j9x548b1l"/><path class="agbh7zajq"/><path class="n9942h1mh"/></g>`,
		"fallback": "withicons-retro:calendar-dates",
	});
}

export default Component;
