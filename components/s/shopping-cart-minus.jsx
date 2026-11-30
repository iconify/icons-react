import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o-3krwghp.css';
import '../../css/h/hwekvjjcl.css';
import '../../css/p/p26ix-97e.css';
import '../../css/z/zq33jzgks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o-3krwghp"/><path class="hwekvjjcl"/><path class="p26ix-97e"/><path class="zq33jzgks"/></g>`,
		"fallback": "kubai-line:shopping-cart-minus",
	});
}

export default Component;
