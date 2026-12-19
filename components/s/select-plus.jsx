import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a3gqpfj8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a3gqpfj8j"/>`,
		"fallback": "qingicon:select-plus",
	});
}

export default Component;
