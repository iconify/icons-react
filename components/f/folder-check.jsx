import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xo9hg6bvb.css';
import '../../css/c/c4-zfd5kk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xo9hg6bvb"/><path class="c4-zfd5kk"/></g>`,
		"fallback": "matita:folder-check",
	});
}

export default Component;
