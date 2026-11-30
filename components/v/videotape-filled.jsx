import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/e0039vblj.css';
import '../../css/p/pxkrozrjm.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/s/smpm51b8t.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGY9ePMbSg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="e0039vblj"/><path class="pxkrozrjm"/><path class="myh6kbc8e"/><path class="smpm51b8t"/></mask><g mask="url(#SVGY9ePMbSg)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`,
		"fallback": "kineticons:videotape-filled",
	});
}

export default Component;
