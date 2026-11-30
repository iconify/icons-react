import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ib0qurs7x.css';
import '../../css/t/t131abrln.css';
import '../../css/i/ip21npbir.css';
import '../../css/v/vreh0bbym.css';
import '../../css/i/ivv_5yb9r.css';
import '../../css/i/i_5ai5b-y.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/o/o1a_9emmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ib0qurs7x"/><path class="t131abrln"/><path class="ip21npbir"/><path class="vreh0bbym"/><path class="ivv_5yb9r"/><path class="i_5ai5b-y"/><path class="xhoh5ub6f"/><path class="o1a_9emmk"/></g>`,
		"fallback": "kineticons:flip-vertical-2-filled",
	});
}

export default Component;
