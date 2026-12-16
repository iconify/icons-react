import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w3018h5zb.css';
import '../../css/i/ixme70but.css';
import '../../css/w/w9_0kzbsl.css';
import '../../css/l/ltwqaqbts.css';
import '../../css/i/ivpzbpyio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="w3018h5zb wm-shadow"/><path class="ixme70but wm-shadow"/><path class="w9_0kzbsl"/><path class="ltwqaqbts"/><path class="ivpzbpyio"/></g>`,
		"fallback": "withicons-brutal:sim-card",
	});
}

export default Component;
