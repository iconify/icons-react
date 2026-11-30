import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/k/kco6rkoix.css';
import '../../css/n/n83e66buy.css';
import '../../css/m/m_18o5_yr.css';
import '../../css/y/ypcej1qzu.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGGVp2M2VL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kco6rkoix"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="n83e66buy"/></g><path class="m_18o5_yr"/><path class="ypcej1qzu"/><g mask="url(#SVGGVp2M2VL)"><path class="sxs-rfblv"/></g></g>`,
		"fallback": "kineticons:cloud-off-filled",
	});
}

export default Component;
