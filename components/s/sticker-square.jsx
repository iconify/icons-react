import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z5_09f8_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z5_09f8_t"/>`,
		"fallback": "qingicon:sticker-square",
	});
}

export default Component;
