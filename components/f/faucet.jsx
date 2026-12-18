import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iuhne5bpu.css';
import '../../css/t/tvc2mtbjo.css';
import '../../css/p/pqbugjykb.css';
import '../../css/f/f2aub5bxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="iuhne5bpu"/><path class="tvc2mtbjo"/><path class="pqbugjykb"/><path class="f2aub5bxt"/></g>`,
		"fallback": "kubai-line:faucet",
	});
}

export default Component;
