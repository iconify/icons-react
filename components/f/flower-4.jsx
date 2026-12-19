import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xx86vsbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xx86vsbvh"/>`,
		"fallback": "qingicon:flower-4",
	});
}

export default Component;
