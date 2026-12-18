import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/k/k4wx37bhl.css';
import '../../css/q/qx56o4brs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><circle class="k4wx37bhl"/><circle class="qx56o4brs"/></g>`,
		"fallback": "nodo:phone-record",
	});
}

export default Component;
