import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ag14nhbmp.css';
import '../../css/g/gkbu25b3d.css';
import '../../css/c/cz-po7b0i.css';
import '../../css/q/q0fmjm9dy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPBsE7bBg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ag14nhbmp"/></mask><g mask="url(#SVGPBsE7bBg)"><path class="gkbu25b3d"/><path class="cz-po7b0i"/></g><path class="q0fmjm9dy"/></g>`,
		"fallback": "kineticons:tags-filled",
	});
}

export default Component;
