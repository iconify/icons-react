import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/g1ngiqbvc.css';
import '../../css/w/w-ylj-hbt.css';
import '../../css/h/hdpl52btn.css';
import '../../css/j/jcm03x5gp.css';
import '../../css/z/zwf2l9byu.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/t/trfp8ac-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGHqxrVPSC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="g1ngiqbvc"/><path class="w-ylj-hbt"/></mask><mask id="SVGrIdhEbOy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hdpl52btn"/></mask><g mask="url(#SVGHqxrVPSC)"><path class="jcm03x5gp"/></g><path class="zwf2l9byu"/><path class="ql9w4rbqj"/><g mask="url(#SVGrIdhEbOy)"><path class="trfp8ac-y"/></g></g>`,
		"fallback": "kineticons:save-check-filled",
	});
}

export default Component;
