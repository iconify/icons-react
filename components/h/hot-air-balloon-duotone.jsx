import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jdk-m01te.css';
import '../../css/c/c-ef0jbrz.css';
import '../../css/f/fb2ngd4wa.css';
import '../../css/j/j58qcnbgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jdk-m01te"/><path class="c-ef0jbrz"/><path class="fb2ngd4wa"/><path class="j58qcnbgd"/><path class="c-ef0jbrz"/></g>`,
		"fallback": "kineticons:hot-air-balloon-duotone",
	});
}

export default Component;
