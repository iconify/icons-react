import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/ni84unbiu.css';
import '../../css/a/a6rtahbog.css';
import '../../css/i/i_5ai5b-y.css';
import '../../css/i/ivv_5yb9r.css';
import '../../css/o/o1a_9emmk.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYgfQqesG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ni84unbiu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a6rtahbog"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i_5ai5b-y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ivv_5yb9r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o1a_9emmk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xhoh5ub6f"/></g></mask><rect mask="url(#SVGYgfQqesG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:flip-horizontal-filled",
	});
}

export default Component;
