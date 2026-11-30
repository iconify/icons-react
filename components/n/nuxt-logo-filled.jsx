import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r31i2bbwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r31i2bbwe"/>`,
		"fallback": "kineticons:nuxt-logo-filled",
	});
}

export default Component;
