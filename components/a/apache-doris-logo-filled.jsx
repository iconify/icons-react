import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ek6j4abjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ek6j4abjl"/>`,
		"fallback": "kineticons:apache-doris-logo-filled",
	});
}

export default Component;
