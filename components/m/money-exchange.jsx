import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7r8cdcmc.css';
import '../../css/y/y06w5fbyq.css';
import '../../css/e/e8r2edzex.css';
import '../../css/q/q8vb9ebzp.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/v/vth2ff_wg.css';
import '../../css/h/ht3rfsb9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k7r8cdcmc"/><path class="y06w5fbyq"/><path class="e8r2edzex"/><path class="q8vb9ebzp"/><path class="h7wqe9wcf"/><path class="vth2ff_wg"/><path class="ht3rfsb9x"/></g>`,
		"fallback": "biskit:money-exchange",
	});
}

export default Component;
