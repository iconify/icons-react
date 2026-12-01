import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lbkpx8z7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lbkpx8z7k"/>`,
		"fallback": "iconaut:text-height-solid",
	});
}

export default Component;
