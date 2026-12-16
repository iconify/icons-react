import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwskqcc7r.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwskqcc7r"/>`,
		"fallback": "pinhead:star-outline",
	});
}

export default Component;
