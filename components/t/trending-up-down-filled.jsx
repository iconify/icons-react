import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/q2q0_732a.css';
import '../../css/b/bna6l9bqv.css';
import '../../css/d/ddhkhq0ec.css';
import '../../css/r/rmrb0ibeg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwliAJfCk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q2q0_732a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bna6l9bqv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ddhkhq0ec"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rmrb0ibeg"/></g></mask><rect mask="url(#SVGwliAJfCk)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:trending-up-down-filled",
	});
}

export default Component;
