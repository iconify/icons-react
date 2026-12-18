import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ppag8p7bm.css';
import '../../css/y/yg5l9nbgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ppag8p7bm"/><path class="yg5l9nbgi"/>`,
		"fallback": "pikaicons:link-chain-horizontal-duo-stroke",
	});
}

export default Component;
