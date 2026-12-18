import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/f/fcfjjs6zm.css';
import '../../css/y/yi33xnb1z.css';
import '../../css/w/wh01rnbpy.css';
import '../../css/h/h5x6vvb4h.css';
import '../../css/k/ko7l4qbug.css';
import '../../css/h/hcdrq505h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="fcfjjs6zm"/><path class="yi33xnb1z"/><path class="wh01rnbpy"/></g><path class="h5x6vvb4h"/><path class="ko7l4qbug"/><path class="hcdrq505h"/>`,
		"fallback": "pikaicons:layout-grid-stack-right-contrast",
	});
}

export default Component;
