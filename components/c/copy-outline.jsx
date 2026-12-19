import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u2dhpr14k.css';
import '../../css/f/fr3rg4bov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u2dhpr14k"/><path class="fr3rg4bov"/></g>`,
		"fallback": "fmicon:copy-outline",
	});
}

export default Component;
