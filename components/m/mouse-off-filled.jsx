import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/y6thofskg.css';
import '../../css/r/rkm1ucbfw.css';
import '../../css/h/huzlu6qec.css';
import '../../css/q/qqdl8xtrs.css';
import '../../css/b/bfxc-8b4e.css';
import '../../css/m/mlo7s6byp.css';
import '../../css/m/mvxzahujb.css';
import '../../css/e/e1-21wt_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjOKn8cCl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="y6thofskg"/><path class="rkm1ucbfw"/></mask><mask id="SVGMavkI6md" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="huzlu6qec"/></mask><g mask="url(#SVGjOKn8cCl)"><path class="qqdl8xtrs"/></g><g mask="url(#SVGMavkI6md)"><path class="bfxc-8b4e"/></g><path class="mlo7s6byp"/><path class="mvxzahujb"/><g mask="url(#SVGMavkI6md)"><path class="e1-21wt_n"/></g></g>`,
		"fallback": "kineticons:mouse-off-filled",
	});
}

export default Component;
