import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pvpbx5bqo.css';
import '../../css/k/k1rb5zr0v.css';
import '../../css/j/jj4lrr3or.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="pvpbx5bqo"/><path class="k1rb5zr0v"/><path class="jj4lrr3or"/></g>`,
		"fallback": "withicons-bauhaus:square-play",
	});
}

export default Component;
