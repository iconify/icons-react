import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fu25_wjie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fu25_wjie"/>`,
		"fallback": "qingicon:input-ai",
	});
}

export default Component;
