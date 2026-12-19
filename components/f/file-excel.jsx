import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fo4k_1i8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fo4k_1i8k"/>`,
		"fallback": "qingicon:file-excel",
	});
}

export default Component;
