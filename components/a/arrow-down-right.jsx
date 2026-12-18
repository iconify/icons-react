import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xax4qjbkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xax4qjbkk"/>`,
		"fallback": "kubai-line:arrow-down-right",
	});
}

export default Component;
