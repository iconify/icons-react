import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b94z-ac5k.css';

const viewBox = {"width":64.04,"height":83.84};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b94z-ac5k"/>`,
		"fallback": "thesvg-color:tanstack-dark",
	});
}

export default Component;
