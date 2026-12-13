import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zp43zb1wy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary zp43zb1wy"/>`,
		"fallback": "iconaut:huggingface-duotone",
	});
}

export default Component;
