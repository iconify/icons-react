import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m8_0hlb1y.css';
import '../../css/v/v936ahbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m8_0hlb1y"/><path class="v936ahbgu"/>`,
		"fallback": "pikaicons:keyboard-wireless-duo-solid",
	});
}

export default Component;
