import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/djg439buv.css';
import '../../css/a/aqzbbofbv.css';
import '../../css/o/oe_4ei33u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="djg439buv"/><path class="aqzbbofbv"/><path class="oe_4ei33u"/></g>`,
		"fallback": "matita:message-square-plus",
	});
}

export default Component;
