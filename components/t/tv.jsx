import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yi7abyb2k.css';
import '../../css/f/fma-e003r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="yi7abyb2k"/><path class="fma-e003r"/></g>`,
		"fallback": "matita:tv",
	});
}

export default Component;
