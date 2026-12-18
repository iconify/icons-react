import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ln3qgy7ys.css';
import '../../css/s/s_7zw9x6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ln3qgy7ys"/><path class="s_7zw9x6f"/></g>`,
		"fallback": "kubai-line:vector-square",
	});
}

export default Component;
