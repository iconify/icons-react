import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/z/z83829bta.css';
import '../../css/c/cpufpoz9c.css';
import '../../css/y/yxy7ourvc.css';
import '../../css/m/mg83j5sxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="z83829bta"/></g><path class="cpufpoz9c"/><path class="yxy7ourvc"/><path class="mg83j5sxk"/></g>`,
		"fallback": "kineticons:file-x-corner-filled",
	});
}

export default Component;
