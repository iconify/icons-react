import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wyhdjcbuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wyhdjcbuk"/>`,
		"fallback": "tabler:volume-4-filled",
	});
}

export default Component;
