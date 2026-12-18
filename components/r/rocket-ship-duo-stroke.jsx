import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rtp44lbwt.css';
import '../../css/m/mkct7xb0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rtp44lbwt"/><path class="mkct7xb0j"/>`,
		"fallback": "pikaicons:rocket-ship-duo-stroke",
	});
}

export default Component;
