import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kukdoql6y.css';
import '../../css/k/kc7445ega.css';
import '../../css/z/z1wpcqbsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kukdoql6y wm-k"/><path class="kc7445ega"/><path class="wm-a z1wpcqbsr"/></g>`,
		"fallback": "withicons:kalash",
	});
}

export default Component;
