import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/syigaexdf.css';
import '../../css/y/y9x_woyjm.css';
import '../../css/s/sveirzbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="syigaexdf"/><path class="y9x_woyjm"/><path class="sveirzbqo"/></g>`,
		"fallback": "fmicon:align-left-outline",
	});
}

export default Component;
