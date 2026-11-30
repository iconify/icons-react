import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q_72jsb6u.css';
import '../../css/o/oy3076fbj.css';
import '../../css/b/b88rx_b7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q_72jsb6u"/><path class="oy3076fbj"/><path class="b88rx_b7j"/></g>`,
		"fallback": "kubai-line:scaling",
	});
}

export default Component;
