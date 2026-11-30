import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c0-drfbfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c0-drfbfc"/>`,
		"fallback": "kineticons:red-hat-logo-filled",
	});
}

export default Component;
