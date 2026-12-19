import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umop0tbdx.css';
import '../../css/q/qg-dqbbcr.css';
import '../../css/i/ilcopfbyn.css';
import '../../css/m/mtotobtmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umop0tbdx"/><path class="qg-dqbbcr"/><path class="ilcopfbyn"/><path class="mtotobtmq"/></g>`,
		"fallback": "fmicon:import-4-broken",
	});
}

export default Component;
