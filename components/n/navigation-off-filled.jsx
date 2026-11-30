import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/w/wa16grv7u.css';
import '../../css/c/c_hej3fvt.css';
import '../../css/e/erj_pw0mc.css';
import '../../css/h/htldm117r.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGWAAjlcKE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ekrtclbdn"/></mask><mask id="SVG0j44xK7s" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wa16grv7u"/></mask><g mask="url(#SVGWAAjlcKE)"><path class="c_hej3fvt"/></g><path class="erj_pw0mc"/><path class="htldm117r"/><g mask="url(#SVG0j44xK7s)"><path class="h5aasnoaq"/></g></g>`,
		"fallback": "kineticons:navigation-off-filled",
	});
}

export default Component;
