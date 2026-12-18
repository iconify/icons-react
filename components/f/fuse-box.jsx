import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/b/b5oa17s2e.css';
import '../../css/h/hxne87brl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="r74nz77gr"/><path class="b5oa17s2e"/><line x1="4" x2="20" y1="9" y2="9"/><path class="hxne87brl"/></g>`,
		"fallback": "nodo:fuse-box",
	});
}

export default Component;
