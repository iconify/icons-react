import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d70533b9f.css';
import '../../css/q/qa6t15b-y.css';
import '../../css/l/lwgs_vbzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d70533b9f"/><path class="qa6t15b-y"/><path class="lwgs_vbzj"/></g>`,
		"fallback": "kubai-line:hourglass",
	});
}

export default Component;
