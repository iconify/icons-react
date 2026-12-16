import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dx8qfkh9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dx8qfkh9t"/>`,
		"fallback": "hugeicons:dashboard-square-01",
	});
}

export default Component;
