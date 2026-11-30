import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fee1clbwp.css';
import '../../css/z/zyy88rbgt.css';
import '../../css/p/pk3n2lbmz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9ynVAZqB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fee1clbwp"/></mask><g mask="url(#SVG9ynVAZqB)"><path class="zyy88rbgt"/><path class="pk3n2lbmz"/></g></g>`,
		"fallback": "kineticons:pill-filled",
	});
}

export default Component;
