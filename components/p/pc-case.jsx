import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kohwz9b1x.css';
import '../../css/p/putxli5bn.css';
import '../../css/q/qd8m_kblk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kohwz9b1x"/><path class="putxli5bn"/><path class="qd8m_kblk"/></g>`,
		"fallback": "kubai-line:pc-case",
	});
}

export default Component;
