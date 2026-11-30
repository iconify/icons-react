import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/r/r5i59457h.css';
import '../../css/m/mpdw4ab7g.css';
import '../../css/l/lhvzw3bre.css';
import '../../css/g/gb680j7bo.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGN7sxtbzI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="r5i59457h"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="mpdw4ab7g"/></g><path class="lhvzw3bre"/><path class="gb680j7bo"/><g mask="url(#SVGN7sxtbzI)"><path class="sxs-rfblv"/></g></g>`,
		"fallback": "kineticons:video-off-filled",
	});
}

export default Component;
