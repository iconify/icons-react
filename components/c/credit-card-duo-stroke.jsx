import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bi4u99bhm.css';
import '../../css/h/hb42fu14n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bi4u99bhm"/><path class="hb42fu14n"/>`,
		"fallback": "pikaicons:credit-card-duo-stroke",
	});
}

export default Component;
