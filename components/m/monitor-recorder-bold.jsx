import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zjf-a-j4e.css';
import '../../css/e/eeb-bqbfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zjf-a-j4e"/><path class="eeb-bqbfu"/></g>`,
		"fallback": "fmicon:monitor-recorder-bold",
	});
}

export default Component;
