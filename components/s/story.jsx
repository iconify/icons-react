import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ufzrkr1ax.css';
import '../../css/y/yukx6eb0d.css';
import '../../css/b/bc9z2st7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ufzrkr1ax"/><circle class="yukx6eb0d"/><path class="bc9z2st7z"/></g>`,
		"fallback": "nodo:story",
	});
}

export default Component;
