import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c1xle3b1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c1xle3b1i"/>`,
		"fallback": "qingicon:package",
	});
}

export default Component;
