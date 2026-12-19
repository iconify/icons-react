import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i5n-_qbqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i5n-_qbqt"/>`,
		"fallback": "qingicon:inner-shadow-left",
	});
}

export default Component;
