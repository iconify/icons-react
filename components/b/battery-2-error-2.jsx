import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/josmm4nce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="josmm4nce"/>`,
		"fallback": "qingicon:battery-2-error-2",
	});
}

export default Component;
