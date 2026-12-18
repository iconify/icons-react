import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bukz0okaw.css';
import '../../css/z/zfj8jkb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bukz0okaw"/><path class="zfj8jkb-b"/></g>`,
		"fallback": "nodo:moose",
	});
}

export default Component;
