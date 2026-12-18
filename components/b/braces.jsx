import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w62czqbcu.css';
import '../../css/s/s9ggk15-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w62czqbcu"/><path class="s9ggk15-p"/></g>`,
		"fallback": "kubai-line:braces",
	});
}

export default Component;
