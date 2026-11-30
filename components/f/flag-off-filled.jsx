import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/k/kn55mvbbi.css';
import '../../css/y/yb6s-j0nw.css';
import '../../css/v/vchdbee2q.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rozi9cc9z.css';
import '../../css/v/vyvb9qbtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGvc4iebeq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kn55mvbbi"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="yb6s-j0nw"/></g><path class="vchdbee2q"/><g mask="url(#SVGvc4iebeq)"><path class="sxs-rfblv"/></g><path class="rozi9cc9z"/><path class="vyvb9qbtm"/></g>`,
		"fallback": "kineticons:flag-off-filled",
	});
}

export default Component;
