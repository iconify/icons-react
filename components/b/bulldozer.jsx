import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ld97-qwoj.css';
import '../../css/w/wrtwp9szp.css';
import '../../css/h/hhuyk8x4i.css';
import '../../css/l/lf8x-ehlm.css';
import '../../css/o/oytmad4aq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ld97-qwoj"/><path class="wrtwp9szp"/><line x1="5.6" x2="9" y1="15.5" y2="12.5"/><circle class="hhuyk8x4i"/><circle class="lf8x-ehlm"/><circle class="oytmad4aq"/></g>`,
		"fallback": "nodo:bulldozer",
	});
}

export default Component;
