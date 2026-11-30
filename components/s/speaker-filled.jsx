import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/z1zq-tbxn.css';
import '../../css/v/vgxeaab1d.css';
import '../../css/j/j8f0m9ozz.css';
import '../../css/w/w419hbcof.css';
import '../../css/a/aehrlhbbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDQsh7xus" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="z1zq-tbxn"/><path class="vgxeaab1d"/><path class="j8f0m9ozz"/></mask><g mask="url(#SVGDQsh7xus)"><path class="w419hbcof"/><path class="aehrlhbbr"/></g></g>`,
		"fallback": "kineticons:speaker-filled",
	});
}

export default Component;
