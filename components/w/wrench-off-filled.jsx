import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/o/oh6dxfs9r.css';
import '../../css/g/gexvdp2fc.css';
import '../../css/i/io8efmb-g.css';
import '../../css/b/bl4iadb0w.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGtyOlnbuU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oh6dxfs9r"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="gexvdp2fc"/></g><path class="io8efmb-g"/><path class="bl4iadb0w"/><g mask="url(#SVGtyOlnbuU)"><path class="sxs-rfblv"/></g></g>`,
		"fallback": "kineticons:wrench-off-filled",
	});
}

export default Component;
