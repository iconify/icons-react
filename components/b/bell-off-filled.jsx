import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/n/njre1sbua.css';
import '../../css/q/q-lkqu_xa.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/t/tyz_nibdy.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rnclsfs6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGCInSXZcB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="njre1sbua"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="q-lkqu_xa"/></g><path class="cya2h9bxi"/><path class="tyz_nibdy"/><g mask="url(#SVGCInSXZcB)"><path class="sxs-rfblv"/></g><path class="rnclsfs6q"/></g>`,
		"fallback": "kineticons:bell-off-filled",
	});
}

export default Component;
