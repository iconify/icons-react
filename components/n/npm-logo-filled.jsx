import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/ve9bqgb_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ve9bqgb_e"/>`,
		"fallback": "kineticons:npm-logo-filled",
	});
}

export default Component;
