import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/e/exq_kdb5r.css';
import '../../css/k/ki2p9ebdy.css';
import '../../css/n/n0yqno39l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="exq_kdb5r"/><path class="ki2p9ebdy"/><path class="n0yqno39l"/></g>`,
		"fallback": "biskit:bar-chart",
	});
}

export default Component;
