import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/k/kz0b2k99u.css';
import '../../css/q/qx5slqb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="kz0b2k99u"/><path class="qx5slqb3n"/></g>`,
		"fallback": "biskit:bar-chart-square-2",
	});
}

export default Component;
