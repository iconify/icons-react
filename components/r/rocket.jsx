import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f7_iyeb0r.css';
import '../../css/u/u15fqibsp.css';
import '../../css/e/e6-ytlvvl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f7_iyeb0r"/><path class="u15fqibsp"/><path class="e6-ytlvvl"/></g>`,
		"fallback": "kubai-duotone:rocket",
	});
}

export default Component;
