import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tx862mbpw.css';
import '../../css/m/mch2fffiy.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGxzC2CbQZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tx862mbpw"/><path class="mch2fffiy"/></mask><g mask="url(#SVGxzC2CbQZ)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`,
		"fallback": "kineticons:proportions-filled",
	});
}

export default Component;
