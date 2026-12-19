import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e1tzyw-ne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e1tzyw-ne"/>`,
		"fallback": "qingicon:square-image-big-plus",
	});
}

export default Component;
