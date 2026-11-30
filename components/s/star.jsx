import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s3w4rqbwp.css';
import '../../css/m/m18ftlnum.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s3w4rqbwp"/><path class="m18ftlnum"/></g>`,
		"fallback": "kubai-duotone:star",
	});
}

export default Component;
