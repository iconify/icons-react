import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vgeswqbjv.css';
import '../../css/o/outpa_ent.css';
import '../../css/w/wetd-ox9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vgeswqbjv"/><path class="outpa_ent"/><path class="wetd-ox9q"/></g>`,
		"fallback": "matita:receipt-euro",
	});
}

export default Component;
