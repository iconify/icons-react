import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zx8afnj3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zx8afnj3q"/>`,
		"fallback": "kineticons:arxiv-logo",
	});
}

export default Component;
