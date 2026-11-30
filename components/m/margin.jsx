import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/it2ieqbka.css';
import '../../css/a/aokm6ybmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="it2ieqbka"/><path class="aokm6ybmu"/></g>`,
		"fallback": "kubai-line:margin",
	});
}

export default Component;
