import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z09f75y0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z09f75y0b"/>`,
		"fallback": "kubai-line:arrow-up-right",
	});
}

export default Component;
