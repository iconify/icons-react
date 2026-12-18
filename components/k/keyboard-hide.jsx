import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpp3om-ga.css';
import '../../css/s/s5r-k5fvj.css';
import '../../css/y/y0_bvwban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hpp3om-ga"/><path class="s5r-k5fvj"/><line x1="8" x2="16" y1="11" y2="11"/><path class="y0_bvwban"/></g>`,
		"fallback": "nodo:keyboard-hide",
	});
}

export default Component;
