import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jt68r1b9i.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/d/dtm4c8b4i.css';
import '../../css/y/y6904sb0w.css';
import '../../css/h/ho7dvbcuz.css';
import '../../css/b/bqik27bxa.css';
import '../../css/o/o_g4_hdly.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGIuhYX6Gn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jt68r1b9i"/><path class="ekrtclbdn"/></mask><mask id="SVG3m482cMg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dtm4c8b4i"/></mask><g mask="url(#SVGIuhYX6Gn)"><path class="y6904sb0w"/></g><path class="ho7dvbcuz"/><path class="bqik27bxa"/><g mask="url(#SVG3m482cMg)"><path class="o_g4_hdly"/></g><g mask="url(#SVG3m482cMg)"><path class="h5aasnoaq"/></g></g>`,
		"fallback": "kineticons:bean-off-filled",
	});
}

export default Component;
