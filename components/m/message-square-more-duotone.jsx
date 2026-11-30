import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zistk-b0s.css';
import '../../css/j/je0wawb_w.css';
import '../../css/p/pz_wm3b8b.css';
import '../../css/f/fcwlc9ihp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zistk-b0s"/><path class="zistk-b0s"/><path class="je0wawb_w"/><path class="pz_wm3b8b"/><path class="fcwlc9ihp"/></g>`,
		"fallback": "kineticons:message-square-more-duotone",
	});
}

export default Component;
