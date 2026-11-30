import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qrzklgs7u.css';
import '../../css/d/db6bh7bvb.css';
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
		"content": `<g class="cuyn6tgcc"><path class="qrzklgs7u"/><path class="db6bh7bvb"/><path class="sezctjb3e"/><path class="hl933l8np"/></g>`,
		"fallback": "kubai-line:signal-zero",
	});
}

export default Component;
