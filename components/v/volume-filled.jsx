import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gcruzwbyo.css';
import '../../css/z/zncszjb8v.css';
import '../../css/y/yep34svbc.css';
import '../../css/j/jkd4grugq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gcruzwbyo"/><path class="zncszjb8v"/><path class="yep34svbc"/><path class="jkd4grugq"/></g>`,
		"fallback": "kineticons:volume-filled",
	});
}

export default Component;
