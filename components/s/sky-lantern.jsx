import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qvx7h2bge.css';
import '../../css/o/oonh-2pes.css';
import '../../css/p/pnvy799nu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qvx7h2bge wm-k"/><path class="oonh-2pes wm-a"/><path class="pnvy799nu"/></g>`,
		"fallback": "withicons:sky-lantern",
	});
}

export default Component;
