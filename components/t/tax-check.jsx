import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avyamnv9s.css';
import '../../css/q/qv679fbqv.css';
import '../../css/a/auaqjtbor.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avyamnv9s"/><path class="qv679fbqv"/><circle class="auaqjtbor"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:tax-check",
	});
}

export default Component;
