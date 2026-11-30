import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zeba6abxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zeba6abxx"/>`,
		"fallback": "kineticons:micro-bit-logo-filled",
	});
}

export default Component;
