import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i60akbcsc.css';
import '../../css/o/o0hsj73tn.css';
import '../../css/z/zs9qq-i1r.css';
import '../../css/r/rmktywb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMJnNeIRe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i60akbcsc"/><path class="o0hsj73tn"/></mask><g mask="url(#SVGMJnNeIRe)"><path class="zs9qq-i1r"/><path class="rmktywb5f"/></g></g>`,
		"fallback": "kineticons:shopping-bag-filled",
	});
}

export default Component;
