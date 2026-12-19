import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rx8m3gbiu.css';
import '../../css/g/gjuqjcbzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rx8m3gbiu"/><path class="gjuqjcbzr"/></g>`,
		"fallback": "fmicon:filter-twotone",
	});
}

export default Component;
