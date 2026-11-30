import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/r/rci6qxb6o.css';
import '../../css/x/xnynx8biy.css';
import '../../css/m/mfsda7bmn.css';
import '../../css/p/p97i8nb_n.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGVqCLgHjs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rci6qxb6o"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="xnynx8biy"/></g><path class="mfsda7bmn"/><path class="p97i8nb_n"/><g mask="url(#SVGVqCLgHjs)"><path class="sxs-rfblv"/></g></g>`,
		"fallback": "kineticons:play-off-filled",
	});
}

export default Component;
