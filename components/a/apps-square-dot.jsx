import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rzbiiy5cf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rzbiiy5cf"/>`,
		"fallback": "qingicon:apps-square-dot",
	});
}

export default Component;
