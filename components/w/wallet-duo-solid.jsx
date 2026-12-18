import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vqgqo21na.css';
import '../../css/k/k6y_dpblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vqgqo21na"/><path class="k6y_dpblv"/>`,
		"fallback": "pikaicons:wallet-duo-solid",
	});
}

export default Component;
