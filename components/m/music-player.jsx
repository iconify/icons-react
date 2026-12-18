import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n4lx3cc9h.css';
import '../../css/j/j0go-5zry.css';
import '../../css/s/s6dh-3j8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n4lx3cc9h"/><path class="j0go-5zry"/><path class="s6dh-3j8m"/></g>`,
		"fallback": "kubai-line:music-player",
	});
}

export default Component;
