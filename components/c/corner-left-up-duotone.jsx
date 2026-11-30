import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vzdt2julk.css';
import '../../css/y/yia6l4bes.css';
import '../../css/t/t6uxlzwuw.css';
import '../../css/v/vwzk8pbpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vzdt2julk"/><path class="yia6l4bes"/><path class="t6uxlzwuw"/><path class="vwzk8pbpk"/></g>`,
		"fallback": "kineticons:corner-left-up-duotone",
	});
}

export default Component;
