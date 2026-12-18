import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f886z5bhy.css';
import '../../css/y/yusqf1ftf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f886z5bhy"/><path class="yusqf1ftf"/>`,
		"fallback": "pikaicons:crypto-currency-ethereum-duo-solid",
	});
}

export default Component;
