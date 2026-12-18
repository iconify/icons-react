import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kwgd_ybjn.css';
import '../../css/r/r2h1qfpsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kwgd_ybjn"/><path class="r2h1qfpsk"/>`,
		"fallback": "pikaicons:wifi-on-duo-stroke",
	});
}

export default Component;
