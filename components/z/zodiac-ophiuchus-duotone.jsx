import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2neapb0q.css';
import '../../css/p/p4qd48r1i.css';
import '../../css/x/x40cfrb2b.css';
import '../../css/b/blil4ds5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j2neapb0q"/><path class="p4qd48r1i"/><path class="x40cfrb2b"/><path class="blil4ds5p"/></g>`,
		"fallback": "kineticons:zodiac-ophiuchus-duotone",
	});
}

export default Component;
