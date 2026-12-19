import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d4jge1bic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d4jge1bic"/>`,
		"fallback": "qingicon:airpod-case-2",
	});
}

export default Component;
