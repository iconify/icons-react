import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o8yqdwh1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o8yqdwh1y"/>`,
		"fallback": "qingicon:circle-square-overlap-3",
	});
}

export default Component;
