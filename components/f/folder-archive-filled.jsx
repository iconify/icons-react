import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vuh52pt0e.css';
import '../../css/i/iqdxc9b2v.css';
import '../../css/i/ie-se3b2y.css';
import '../../css/o/ojh1t1bwj.css';
import '../../css/h/hx_sx9aal.css';
import '../../css/l/l8tifobns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6yXkycAR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vuh52pt0e"/></mask><g mask="url(#SVG6yXkycAR)"><path class="iqdxc9b2v"/><path class="ie-se3b2y"/><path class="ojh1t1bwj"/></g><path class="hx_sx9aal"/><path class="l8tifobns"/></g>`,
		"fallback": "kineticons:folder-archive-filled",
	});
}

export default Component;
