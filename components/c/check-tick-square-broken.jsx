import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p125ox2hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p125ox2hz"/>`,
		"fallback": "pikaicons:check-tick-square-broken",
	});
}

export default Component;
