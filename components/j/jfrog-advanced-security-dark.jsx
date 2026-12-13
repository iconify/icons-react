import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yc7w1ibog.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yc7w1ibog"/>`,
		"fallback": "selfhst:jfrog-advanced-security-dark",
	});
}

export default Component;
