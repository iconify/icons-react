import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/s/szg9w79fv.css';
import '../../css/f/fufk7n0zu.css';
import '../../css/k/k5wwfjjgy.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/g/gqmxlpbiu.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/f/f960nwbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVG1AgRzcuu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="szg9w79fv"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="fufk7n0zu"/></g><path class="k5wwfjjgy"/><path class="xhoh5ub6f"/><path class="gqmxlpbiu"/><g mask="url(#SVG1AgRzcuu)"><path class="sxs-rfblv"/></g><path class="f960nwbew"/></g>`,
		"fallback": "kineticons:umbrella-off-filled",
	});
}

export default Component;
