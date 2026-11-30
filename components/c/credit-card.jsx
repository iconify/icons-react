import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/udzhsxb0e.css';
import '../../css/t/ttg452bci.css';
import '../../css/z/zkwf16bxx.css';
import '../../css/l/ly-h3ibox.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGjhkYcbLA" clipPathUnits="userSpaceOnUse"><path class="udzhsxb0e"/></clipPath></defs><path class="ttg452bci"/><g clip-path="url(#SVGjhkYcbLA)"><path class="zkwf16bxx"/></g><path class="ly-h3ibox"/></g>`,
		"fallback": "kubai-duotone:credit-card",
	});
}

export default Component;
