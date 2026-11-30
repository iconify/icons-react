import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cb514ov4e.css';
import '../../css/o/oi7bpfbgn.css';
import '../../css/b/bcq2mt3-h.css';
import '../../css/p/pig1ome-o.css';
import '../../css/c/cbe2i_bnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGv6fadeBY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cb514ov4e"/></mask><mask id="SVGSvIAKdPm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oi7bpfbgn"/></mask><g mask="url(#SVGv6fadeBY)"><path class="bcq2mt3-h"/></g><g mask="url(#SVGSvIAKdPm)"><path class="pig1ome-o"/></g><path class="cbe2i_bnv"/></g>`,
		"fallback": "kineticons:cloud-check-filled",
	});
}

export default Component;
