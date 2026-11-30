import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x5fj_1brx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x5fj_1brx"/>`,
		"fallback": "kineticons:micro-bit-logo",
	});
}

export default Component;
