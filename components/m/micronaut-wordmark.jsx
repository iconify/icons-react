import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uyr75_bfb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uyr75_bfb"/>`,
		"fallback": "devicon:micronaut-wordmark",
	});
}

export default Component;
