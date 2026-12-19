import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r5r_ctbdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r5r_ctbdr"/>`,
		"fallback": "qingicon:message-circle-arrow-right",
	});
}

export default Component;
