import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnigqjbjl.css';
import '../../css/r/rwzfq29ln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnigqjbjl"/><path class="rwzfq29ln"/>`,
		"fallback": "pikaicons:map-pin-duo-stroke",
	});
}

export default Component;
