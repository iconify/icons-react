import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m0uyvgb5m.css';
import '../../css/y/y4cbqnbbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m0uyvgb5m"/><path class="y4cbqnbbv"/>`,
		"fallback": "pikaicons:pin-duo-stroke",
	});
}

export default Component;
