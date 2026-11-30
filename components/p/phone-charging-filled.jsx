import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/a57-kmzoy.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGUhnDKe1S" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="a57-kmzoy"/></mask><g mask="url(#SVGUhnDKe1S)"><path class="mpo0wcbat"/><path class="x8xyidb1n"/></g></g>`,
		"fallback": "kineticons:phone-charging-filled",
	});
}

export default Component;
