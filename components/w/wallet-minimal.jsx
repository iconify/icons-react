import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jwv7csbug.css';
import '../../css/m/m12ieqboz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jwv7csbug"/><path class="m12ieqboz"/></g>`,
		"fallback": "kineticons:wallet-minimal",
	});
}

export default Component;
