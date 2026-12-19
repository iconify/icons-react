import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ecg7lqq8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ecg7lqq8u"/>`,
		"fallback": "qingicon:folder-arrow-up-corner",
	});
}

export default Component;
