import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nlrebvbpd.css';
import '../../css/t/tp2y2rbhj.css';
import '../../css/h/h3a-npuav.css';
import '../../css/i/ids3fnbis.css';
import '../../css/j/jl29_kbzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG22RJee5A" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nlrebvbpd"/></mask><g mask="url(#SVG22RJee5A)"><path class="tp2y2rbhj"/><path class="h3a-npuav"/></g><path class="ids3fnbis"/><path class="jl29_kbzo"/></g>`,
		"fallback": "kineticons:groceries-filled",
	});
}

export default Component;
