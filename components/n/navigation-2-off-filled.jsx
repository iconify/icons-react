import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/ekrtclbdn.css';
import '../../css/v/vo75urq0s.css';
import '../../css/v/ve5b58twl.css';
import '../../css/j/jyj8uubcd.css';
import '../../css/a/ax6933v7l.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGWAAjlcKE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ekrtclbdn"/></mask><mask id="SVG4zrPtcMM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vo75urq0s"/></mask><g mask="url(#SVGWAAjlcKE)"><path class="ve5b58twl"/></g><path class="jyj8uubcd"/><path class="ax6933v7l"/><g mask="url(#SVG4zrPtcMM)"><path class="h5aasnoaq"/></g></g>`,
		"fallback": "kineticons:navigation-2-off-filled",
	});
}

export default Component;
