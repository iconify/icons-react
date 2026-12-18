import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v90gbqbox.css';
import '../../css/b/b9lo9ab8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="v90gbqbox"/><path class="b9lo9ab8t"/></g>`,
		"fallback": "nodo:planet",
	});
}

export default Component;
