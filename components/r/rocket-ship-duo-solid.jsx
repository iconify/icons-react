import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k5e-p_2ux.css';
import '../../css/i/imf2q4bjc.css';
import '../../css/v/vec_4o22e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k5e-p_2ux"/><path class="imf2q4bjc"/><path class="vec_4o22e"/>`,
		"fallback": "pikaicons:rocket-ship-duo-solid",
	});
}

export default Component;
