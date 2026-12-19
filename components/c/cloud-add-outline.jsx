import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ly_7crb9h.css';
import '../../css/e/etbskdbgi.css';
import '../../css/g/gtx1cxn1r.css';
import '../../css/z/zuh41cb1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ly_7crb9h"/><path class="etbskdbgi"/><path class="gtx1cxn1r"/><path class="zuh41cb1z"/></g>`,
		"fallback": "fmicon:cloud-add-outline",
	});
}

export default Component;
