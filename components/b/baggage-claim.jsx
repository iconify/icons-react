import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lmbmwja0c.css';
import '../../css/q/qk4dx8bph.css';
import '../../css/q/q0ux5g5ph.css';
import '../../css/r/ry56o7axb.css';
import '../../css/h/habun6bti.css';
import '../../css/t/t20xnhb1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lmbmwja0c"/><rect class="qk4dx8bph"/><path class="q0ux5g5ph"/><circle class="ry56o7axb"/><circle class="habun6bti"/><circle class="t20xnhb1r"/></g>`,
		"fallback": "nodo:baggage-claim",
	});
}

export default Component;
