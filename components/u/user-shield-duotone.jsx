import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uz1s81knx.css';
import '../../css/x/xu5ev5e_g.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/v/vftmbtb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uz1s81knx"/><path class="xu5ev5e_g"/><path class="nyeqy1xus"/><path class="vftmbtb4a"/><path class="xu5ev5e_g"/><path class="nyeqy1xus"/></g>`,
		"fallback": "kineticons:user-shield-duotone",
	});
}

export default Component;
