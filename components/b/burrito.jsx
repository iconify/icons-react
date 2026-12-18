import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p52oq6beb.css';
import '../../css/y/y9yifsbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p52oq6beb"/><path class="y9yifsbrq"/></g>`,
		"fallback": "nodo:burrito",
	});
}

export default Component;
