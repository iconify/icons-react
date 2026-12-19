import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/noj7oft_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="noj7oft_b"/>`,
		"fallback": "qingicon:stack-4",
	});
}

export default Component;
