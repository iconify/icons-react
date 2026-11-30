import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/t7tkbsbgo.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/g/g_tp0ngdh.css';
import '../../css/r/rgx5-1axj.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMq13iboR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="t7tkbsbgo"/><path class="myh6kbc8e"/><path class="g_tp0ngdh"/><path class="rgx5-1axj"/></mask><g mask="url(#SVGMq13iboR)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`,
		"fallback": "kineticons:cassette-filled",
	});
}

export default Component;
