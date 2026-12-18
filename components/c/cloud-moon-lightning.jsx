import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v0tyibb0t.css';
import '../../css/j/juna9k5bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v0tyibb0t"/><path class="juna9k5bg"/></g>`,
		"fallback": "nodo:cloud-moon-lightning",
	});
}

export default Component;
