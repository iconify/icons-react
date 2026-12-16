import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vpclkub6d.css';
import '../../css/w/wf7sijb0y.css';
import '../../css/w/ww97mxbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="vpclkub6d"/><path class="wf7sijb0y"/><path class="ww97mxbjx"/></g>`,
		"fallback": "hugeicons:mail-minus-01",
	});
}

export default Component;
