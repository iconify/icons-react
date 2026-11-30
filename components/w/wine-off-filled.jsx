import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jktsy-b_c.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/v/v_8yp60du.css';
import '../../css/f/f_ju57bsx.css';
import '../../css/f/fmma7fifq.css';
import '../../css/l/l7ajxi8vh.css';
import '../../css/m/m-t_dfbvg.css';
import '../../css/q/qdujxgbnu.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbAjh5cEV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jktsy-b_c"/><path class="ekrtclbdn"/></mask><mask id="SVGNMDARctL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="v_8yp60du"/></mask><g mask="url(#SVGbAjh5cEV)"><path class="f_ju57bsx"/></g><path class="fmma7fifq"/><g mask="url(#SVGNMDARctL)"><path class="l7ajxi8vh"/></g><path class="m-t_dfbvg"/><path class="qdujxgbnu"/><g mask="url(#SVGNMDARctL)"><path class="h5aasnoaq"/></g></g>`,
		"fallback": "kineticons:wine-off-filled",
	});
}

export default Component;
