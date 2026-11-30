import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/q/qowqzpb5b.css';
import '../../css/b/bk_x5vyfz.css';
import '../../css/f/flkwrxb6f.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gzk_0n7kl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVG4xUXzcsV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qowqzpb5b"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="bk_x5vyfz"/></g><path class="flkwrxb6f"/><g mask="url(#SVG4xUXzcsV)"><path class="sxs-rfblv"/></g><path class="gzk_0n7kl"/></g>`,
		"fallback": "kineticons:message-square-off-filled",
	});
}

export default Component;
