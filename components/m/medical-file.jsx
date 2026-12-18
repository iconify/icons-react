import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wj_n8hboy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wj_n8hboy"/>`,
		"fallback": "pikaicons:medical-file",
	});
}

export default Component;
