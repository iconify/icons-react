import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pu86t4tkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="pu86t4tkm"/>`,
		"fallback": "pikaicons:map-pin-solid",
	});
}

export default Component;
