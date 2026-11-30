import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x6ebq8bzr.css';
import '../../css/j/jw9fi2z7h.css';
import '../../css/q/qxts-8b3u.css';
import '../../css/k/k_drikkyl.css';
import '../../css/u/u1z85bchc.css';
import '../../css/f/f__xa09kh.css';
import '../../css/s/s7i5zzbqx.css';
import '../../css/f/f-1o-biwt.css';
import '../../css/n/nz7emjbiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgGheldhI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x6ebq8bzr"/><path class="jw9fi2z7h"/><path class="qxts-8b3u"/><path class="k_drikkyl"/></mask><g mask="url(#SVGgGheldhI)"><path class="u1z85bchc"/><path class="f__xa09kh"/></g><path class="s7i5zzbqx"/><path class="f-1o-biwt"/><path class="nz7emjbiq"/></g>`,
		"fallback": "kineticons:ruler-dimension-line-filled",
	});
}

export default Component;
