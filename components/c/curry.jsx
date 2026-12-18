import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jli1nj4mj.css';
import '../../css/d/dd7u9q90o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jli1nj4mj"/><path class="dd7u9q90o"/></g>`,
		"fallback": "nodo:curry",
	});
}

export default Component;
