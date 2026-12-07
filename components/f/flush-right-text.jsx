import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fulp4bbux.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fulp4bbux"/>`,
		"fallback": "pinhead:flush-right-text",
	});
}

export default Component;
