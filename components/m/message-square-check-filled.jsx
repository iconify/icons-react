import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/g1j-8pb2k.css';
import '../../css/p/px6rk97jk.css';
import '../../css/e/ens2njbhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGa1le2cMt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="g1j-8pb2k"/></mask><g mask="url(#SVGa1le2cMt)"><path class="px6rk97jk"/><path class="ens2njbhi"/></g></g>`,
		"fallback": "kineticons:message-square-check-filled",
	});
}

export default Component;
