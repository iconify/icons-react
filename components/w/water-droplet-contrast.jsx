import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hemjizbas.css';
import '../../css/q/qmw07otma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hemjizbas"/><path class="qmw07otma"/>`,
		"fallback": "pikaicons:water-droplet-contrast",
	});
}

export default Component;
