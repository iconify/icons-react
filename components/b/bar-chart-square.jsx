import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/q/qriclg0cx.css';
import '../../css/d/dc9n_o3sn.css';
import '../../css/n/n-rx7cceo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="qriclg0cx"/><path class="dc9n_o3sn"/><path class="n-rx7cceo"/></g>`,
		"fallback": "biskit:bar-chart-square",
	});
}

export default Component;
