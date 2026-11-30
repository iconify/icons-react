import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/i/i9xv_cbdz.css';
import '../../css/g/gxftty-ov.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="i9xv_cbdz"/><path class="gxftty-ov"/></g>`,
		"fallback": "kubai-duotone:wireless-charger",
	});
}

export default Component;
