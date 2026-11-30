import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cc4nddcvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cc4nddcvk"/>`,
		"fallback": "kineticons:testcafe-logo",
	});
}

export default Component;
