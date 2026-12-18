import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vuym1hbct.css';
import '../../css/v/vsjxmd40z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vuym1hbct"/><path class="vsjxmd40z"/>`,
		"fallback": "pikaicons:lightning-thunder-electric-on-duo-stroke",
	});
}

export default Component;
