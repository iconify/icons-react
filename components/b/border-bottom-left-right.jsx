import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t3auasb9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t3auasb9c"/>`,
		"fallback": "qingicon:border-bottom-left-right",
	});
}

export default Component;
