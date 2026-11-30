import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f9leffbnv.css';
import '../../css/g/g_tu0bbjw.css';
import '../../css/s/sezctjb3e.css';
import '../../css/h/hl933l8np.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f9leffbnv"/><path class="g_tu0bbjw"/><path class="sezctjb3e"/><path class="hl933l8np"/></g>`,
		"fallback": "kubai-line:signal-medium",
	});
}

export default Component;
