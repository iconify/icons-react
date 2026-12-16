import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m3zoi6b-m.css';
import '../../css/i/ihzvffbsm.css';
import '../../css/k/k-exe9sux.css';
import '../../css/o/o1iyaqbsw.css';
import '../../css/t/tdi1wmbux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="m3zoi6b-m"/><path class="ihzvffbsm wm-shine"/><path class="k-exe9sux wm-k"/><path class="o1iyaqbsw wm-a"/><path class="tdi1wmbux wm-s"/></g>`,
		"fallback": "withicons-kawaii:server-off",
	});
}

export default Component;
