import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c2rhccgij.css';
import '../../css/k/kfc744bnc.css';
import '../../css/i/i9shobb7y.css';
import '../../css/m/mpo0wcbat.css';
import '../../css/x/x8xyidb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZrzG7dPD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c2rhccgij"/><path class="kfc744bnc"/><path class="i9shobb7y"/></mask><g mask="url(#SVGZrzG7dPD)"><path class="mpo0wcbat"/><path class="x8xyidb1n"/></g></g>`,
		"fallback": "kineticons:pc-case-filled",
	});
}

export default Component;
