import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yc8qo8o1u.css';
import '../../css/e/ewb3yfpii.css';
import '../../css/f/fjwjpebfs.css';
import '../../css/a/a-nmdml3a.css';
import '../../css/z/z2cu1n7fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGmrN2btQy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yc8qo8o1u"/><path class="ewb3yfpii"/><path class="fjwjpebfs"/></mask><g mask="url(#SVGmrN2btQy)"><path class="a-nmdml3a"/><path class="z2cu1n7fz"/></g></g>`,
		"fallback": "kineticons:form-input-filled",
	});
}

export default Component;
