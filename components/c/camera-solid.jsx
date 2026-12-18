import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vdy6zqbof.css';
import '../../css/l/lnfserj5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vdy6zqbof"/><path clip-rule="evenodd" class="lnfserj5n"/>`,
		"fallback": "pikaicons:camera-solid",
	});
}

export default Component;
