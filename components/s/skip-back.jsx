import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/f/f4-lu6biy.css';
import '../../css/e/edwcwygqg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="f4-lu6biy"/><path class="edwcwygqg"/></g>`,
		"fallback": "kubai-duotone:skip-back",
	});
}

export default Component;
