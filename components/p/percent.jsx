import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/l/loea-5_3h.css';
import '../../css/v/v6zpflb0x.css';
import '../../css/h/h5-j9_bjs.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="loea-5_3h"/><path class="v6zpflb0x"/><path class="h5-j9_bjs"/></g>`,
		"fallback": "kubai-duotone:percent",
	});
}

export default Component;
