import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pg8_qj_ja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pg8_qj_ja"/>`,
		"fallback": "kineticons:dynatrace-logo-filled",
	});
}

export default Component;
