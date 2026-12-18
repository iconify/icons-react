import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kj3jf2bge.css';
import '../../css/e/exz4s0b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kj3jf2bge"/><path class="exz4s0b7t"/>`,
		"fallback": "pikaicons:prescription-rx-duo-stroke",
	});
}

export default Component;
