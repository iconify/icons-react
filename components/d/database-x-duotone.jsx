import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wex8dxgif.css';
import '../../css/f/f28uwz1si.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wex8dxgif"/><path class="f28uwz1si"/></g>`,
		"fallback": "pullo:database-x-duotone",
	});
}

export default Component;
