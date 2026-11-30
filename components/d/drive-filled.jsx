import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/ix004jq6z.css';
import '../../css/n/nsob1ebxu.css';
import '../../css/l/lgnt7qgxd.css';
import '../../css/n/n8218tbyq.css';
import '../../css/w/w40t9b6gy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLHu1geGX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ix004jq6z"/><path class="nsob1ebxu"/><path class="lgnt7qgxd"/></mask><g mask="url(#SVGLHu1geGX)"><path class="n8218tbyq"/><path class="w40t9b6gy"/></g></g>`,
		"fallback": "kineticons:drive-filled",
	});
}

export default Component;
