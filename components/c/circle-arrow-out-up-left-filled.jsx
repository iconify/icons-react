import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jxpk4hrtc.css';
import '../../css/j/jlbesesku.css';
import '../../css/b/b-6jjs3qf.css';
import '../../css/n/n24nne2jv.css';
import '../../css/h/hq10jl7ff.css';
import '../../css/l/ll2c732-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdHv57cQi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jxpk4hrtc"/></mask><mask id="SVG7uGsbd3z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jlbesesku"/></mask><g mask="url(#SVGdHv57cQi)"><path class="b-6jjs3qf"/></g><path class="n24nne2jv"/><g mask="url(#SVG7uGsbd3z)"><path class="hq10jl7ff"/></g><path class="ll2c732-n"/></g>`,
		"fallback": "kineticons:circle-arrow-out-up-left-filled",
	});
}

export default Component;
