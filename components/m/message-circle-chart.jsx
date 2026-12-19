import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/osoix_bmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="osoix_bmo"/>`,
		"fallback": "qingicon:message-circle-chart",
	});
}

export default Component;
