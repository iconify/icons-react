import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kozx64joa.css';
import '../../css/q/qdgpjvbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kozx64joa"/><path class="qdgpjvbki"/></g>`,
		"fallback": "nodo:llama",
	});
}

export default Component;
