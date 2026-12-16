import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b6m4n-aut.css';
import '../../css/b/bdrppibsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b6m4n-aut"/><path class="bdrppibsr"/></g>`,
		"fallback": "tabler:circuit-resistor-variable",
	});
}

export default Component;
