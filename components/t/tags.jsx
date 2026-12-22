import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g34ujgbee.css';
import '../../css/k/k-uq--g7x.css';
import '../../css/h/hkbtp-h4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="g34ujgbee"/><path class="k-uq--g7x"/><path class="hkbtp-h4y"/></g>`,
		"fallback": "matita:tags",
	});
}

export default Component;
