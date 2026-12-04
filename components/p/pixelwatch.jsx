import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kw4_x7bfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kw4_x7bfc"/>`,
		"fallback": "cbi:pixelwatch",
	});
}

export default Component;
