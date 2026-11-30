import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n-6vj23ua.css';
import '../../css/b/bee390bjw.css';
import '../../css/a/afmaaubhw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n-6vj23ua"/><path class="bee390bjw"/><path class="afmaaubhw"/></g>`,
		"fallback": "kubai-duotone:car-key",
	});
}

export default Component;
