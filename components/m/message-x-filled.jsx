import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j4nji6aay.css';
import '../../css/i/injo8_b4k.css';
import '../../css/o/orijt-b6y.css';
import '../../css/j/jcbc7rpks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGF6nrgbuu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j4nji6aay"/><path class="injo8_b4k"/></mask><g mask="url(#SVGF6nrgbuu)"><path class="orijt-b6y"/><path class="jcbc7rpks"/></g></g>`,
		"fallback": "kineticons:message-x-filled",
	});
}

export default Component;
