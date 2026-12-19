import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vhn8ukb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vhn8ukb7c"/>`,
		"fallback": "qingicon:circle-chevron-right-left",
	});
}

export default Component;
