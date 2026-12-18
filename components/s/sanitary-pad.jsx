import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpotdwb9e.css';
import '../../css/m/mvpabr0iw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zpotdwb9e"/><path class="mvpabr0iw"/></g>`,
		"fallback": "nodo:sanitary-pad",
	});
}

export default Component;
