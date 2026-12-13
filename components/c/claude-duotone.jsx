import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vwt5b3bkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary vwt5b3bkk"/>`,
		"fallback": "iconaut:claude-duotone",
	});
}

export default Component;
