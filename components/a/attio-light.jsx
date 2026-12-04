import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e18-ygqji.css';

const viewBox = {"width":69,"height":56};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e18-ygqji"/>`,
		"fallback": "thesvg-color:attio-light",
	});
}

export default Component;
