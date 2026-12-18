import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rpgoq2q0t.css';
import '../../css/d/dxt4vubhn.css';
import '../../css/o/oe7_p91vm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="5.5" x2="18.5" y1="4" y2="4"/><path class="rpgoq2q0t"/><circle class="dxt4vubhn"/><path class="oe7_p91vm"/></g>`,
		"fallback": "nodo:puppet",
	});
}

export default Component;
