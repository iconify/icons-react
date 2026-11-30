import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/j/j5baogbem.css';
import '../../css/z/zvg3vyivl.css';
import '../../css/o/onqqh0b5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="kgj-2cc9w"/><path class="j5baogbem"/><path class="zvg3vyivl"/><path class="onqqh0b5x"/></g>`,
		"fallback": "kineticons:receipt-indian-rupee-duotone",
	});
}

export default Component;
