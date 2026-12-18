import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q-nv3xb8t.css';
import '../../css/c/c3ozsnbha.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q-nv3xb8t"/><path class="c3ozsnbha"/><path class="mieitetne"/></g>`,
		"fallback": "nodo:globe-search",
	});
}

export default Component;
