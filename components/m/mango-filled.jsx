import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cbsibdc3t.css';
import '../../css/h/h7c0m2_by.css';
import '../../css/h/hm-bdhbib.css';
import '../../css/q/q0yllcclq.css';
import '../../css/z/ztid7wbvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqq6nVdnj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cbsibdc3t"/></mask><mask id="SVGXWwAkSTh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="h7c0m2_by"/></mask><g mask="url(#SVGqq6nVdnj)"><path class="hm-bdhbib"/><path class="q0yllcclq"/></g><g mask="url(#SVGXWwAkSTh)"><path class="ztid7wbvv"/></g></g>`,
		"fallback": "kineticons:mango-filled",
	});
}

export default Component;
