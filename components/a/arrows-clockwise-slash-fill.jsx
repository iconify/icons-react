import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qpfao7bwx.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qpfao7bwx"/>`,
		"fallback": "pullo:arrows-clockwise-slash-fill",
	});
}

export default Component;
