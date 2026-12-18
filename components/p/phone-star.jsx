import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xjz_yubub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xjz_yubub"/>`,
		"fallback": "nodo:phone-star",
	});
}

export default Component;
