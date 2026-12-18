import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy4lni8mv.css';
import '../../css/i/iupp-r5fj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zy4lni8mv"/><path class="iupp-r5fj"/></g>`,
		"fallback": "nodo:bookmarks",
	});
}

export default Component;
