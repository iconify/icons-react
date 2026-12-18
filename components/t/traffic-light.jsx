import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n7p84ob5d.css';
import '../../css/i/inswj14wk.css';
import '../../css/l/lf940mbnz.css';
import '../../css/k/ktqzb_b3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="n7p84ob5d"/><circle class="inswj14wk"/><circle class="lf940mbnz"/><circle class="ktqzb_b3r"/></g>`,
		"fallback": "nodo:traffic-light",
	});
}

export default Component;
