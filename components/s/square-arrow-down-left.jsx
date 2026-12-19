import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pb5j6-bgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pb5j6-bgl"/>`,
		"fallback": "qingicon:square-arrow-down-left",
	});
}

export default Component;
