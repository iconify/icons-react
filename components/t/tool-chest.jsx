import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/idednqb6t.css';
import '../../css/i/icw-7fb0t.css';
import '../../css/f/f5cxgmh2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="idednqb6t"/><circle class="icw-7fb0t"/><circle class="f5cxgmh2f"/></g>`,
		"fallback": "nodo:tool-chest",
	});
}

export default Component;
