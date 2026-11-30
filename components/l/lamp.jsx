import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hgkcx5bbu.css';
import '../../css/k/kcswq4b9x.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hgkcx5bbu"/><path class="kcswq4b9x"/></g>`,
		"fallback": "kubai-duotone:lamp",
	});
}

export default Component;
