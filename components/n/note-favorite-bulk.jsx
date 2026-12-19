import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u25aopbzy.css';
import '../../css/b/bmkenk5-r.css';
import '../../css/x/x4fkmubwe.css';
import '../../css/j/j9oze8cld.css';
import '../../css/d/djbbknb6b.css';
import '../../css/b/bc3acx4ak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u25aopbzy"/><path class="bmkenk5-r"/><path class="x4fkmubwe"/><path class="j9oze8cld"/><path class="djbbknb6b"/><path class="bc3acx4ak"/></g>`,
		"fallback": "fmicon:note-favorite-bulk",
	});
}

export default Component;
