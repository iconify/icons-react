import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6tl54q7d.css';
import '../../css/t/ttr3xli5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z6tl54q7d"/><rect class="ttr3xli5n"/></g>`,
		"fallback": "nodo:embed",
	});
}

export default Component;
