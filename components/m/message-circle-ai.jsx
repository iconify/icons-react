import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s9rctbcxu.css';
import '../../css/v/v9pzs5b9c.css';
import '../../css/y/y-rfydb1x.css';
import '../../css/w/w_6z4lbxl.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s9rctbcxu"/><path class="v9pzs5b9c"/><path class="y-rfydb1x"/><path class="w_6z4lbxl"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:message-circle-ai",
	});
}

export default Component;
