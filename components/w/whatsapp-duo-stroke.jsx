import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eq-ejpbou.css';
import '../../css/q/qz1xbobcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eq-ejpbou"/><path class="qz1xbobcz"/>`,
		"fallback": "pikaicons:whatsapp-duo-stroke",
	});
}

export default Component;
