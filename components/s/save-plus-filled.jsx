import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j6w-8d3nq.css';
import '../../css/g/g1ngiqbvc.css';
import '../../css/o/o9649nm5x.css';
import '../../css/q/qcp732bgp.css';
import '../../css/u/uilgr-blv.css';
import '../../css/a/agx56bc7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwiwzycSi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j6w-8d3nq"/><path class="g1ngiqbvc"/></mask><g mask="url(#SVGwiwzycSi)"><path class="o9649nm5x"/></g><path class="qcp732bgp"/><path class="uilgr-blv"/><path class="agx56bc7q"/></g>`,
		"fallback": "kineticons:save-plus-filled",
	});
}

export default Component;
