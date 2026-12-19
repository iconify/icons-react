import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hjd3tzq5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hjd3tzq5c"/>`,
		"fallback": "qingicon:message-circle-time",
	});
}

export default Component;
