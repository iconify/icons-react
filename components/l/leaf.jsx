import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-6thacwc.css';
import '../../css/a/a_526wbgl.css';
import '../../css/v/vzj5yqbbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m-6thacwc"/><path class="a_526wbgl"/><path class="vzj5yqbbd"/></g>`,
		"fallback": "kubai-line:leaf",
	});
}

export default Component;
