import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kgu189bjt.css';
import '../../css/c/crebknhmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kgu189bjt"/><path class="crebknhmu"/>`,
		"fallback": "pikaicons:water-droplet-duo-stroke",
	});
}

export default Component;
