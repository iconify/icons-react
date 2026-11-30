import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g372e-bto.css';
import '../../css/p/pbzxplb4x.css';
import '../../css/s/s8o8h54_s.css';
import '../../css/h/h-chwxllo.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g372e-bto"/><path class="pbzxplb4x"/><path class="s8o8h54_s"/><path class="h-chwxllo"/></g>`,
		"fallback": "kubai-duotone:gamepad",
	});
}

export default Component;
