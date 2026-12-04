import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7npy0bou.css';

const viewBox = {"width":32,"height":40};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j7npy0bou"/>`,
		"fallback": "thesvg-color:rolls-royce-motor-cars",
	});
}

export default Component;
