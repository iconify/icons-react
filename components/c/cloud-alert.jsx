import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o_c0467bj.css';
import '../../css/a/aqo95qblp.css';
import '../../css/u/uzf66lk6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o_c0467bj"/><path class="aqo95qblp"/><path class="uzf66lk6n"/></g>`,
		"fallback": "kubai-line:cloud-alert",
	});
}

export default Component;
