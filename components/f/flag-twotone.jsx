import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/bfqbrum8b.css';
import '../../css/s/s_5o4n8dk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="bfqbrum8b"/><path class="s_5o4n8dk"/></g>`,
		"fallback": "fmicon:flag-twotone",
	});
}

export default Component;
