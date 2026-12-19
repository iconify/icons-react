import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/am7rrocob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="am7rrocob"/>`,
		"fallback": "fmicon:archive-minus-bold",
	});
}

export default Component;
