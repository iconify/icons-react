import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y7l2_p9wk.css';
import '../../css/o/o8oz51b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y7l2_p9wk"/><path class="o8oz51b4j"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-duo-stroke",
	});
}

export default Component;
