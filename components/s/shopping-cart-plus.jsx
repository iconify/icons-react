import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o-3krwghp.css';
import '../../css/u/ur67a932v.css';
import '../../css/p/p26ix-97e.css';
import '../../css/o/oehmtka8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o-3krwghp"/><path class="ur67a932v"/><path class="p26ix-97e"/><path class="oehmtka8z"/></g>`,
		"fallback": "kubai-line:shopping-cart-plus",
	});
}

export default Component;
