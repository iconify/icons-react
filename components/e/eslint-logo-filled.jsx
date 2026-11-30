import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qsd62lbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qsd62lbms"/>`,
		"fallback": "kineticons:eslint-logo-filled",
	});
}

export default Component;
