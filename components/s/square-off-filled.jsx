import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rkm1ucbfw.css';
import '../../css/z/zsx7y0bzg.css';
import '../../css/s/s55olbcqz.css';
import '../../css/s/s6tu_pb7m.css';
import '../../css/s/sofh83b9e.css';
import '../../css/e/e1-21wt_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGAyVMjlqd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rkm1ucbfw"/></mask><mask id="SVGgpJS1dWb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zsx7y0bzg"/></mask><g mask="url(#SVGAyVMjlqd)"><path class="s55olbcqz"/></g><path class="s6tu_pb7m"/><path class="sofh83b9e"/><g mask="url(#SVGgpJS1dWb)"><path class="e1-21wt_n"/></g></g>`,
		"fallback": "kineticons:square-off-filled",
	});
}

export default Component;
