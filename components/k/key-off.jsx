import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h_livq5kh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h_livq5kh"/>`,
		"fallback": "qingicon:key-off",
	});
}

export default Component;
