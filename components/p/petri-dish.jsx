import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/m/mmontacnh.css';
import '../../css/b/b90xlgd9p.css';
import '../../css/v/vgqpksb1m.css';
import '../../css/q/qzb_iccqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="mmontacnh"/><path class="b90xlgd9p"/><path class="vgqpksb1m"/><path class="qzb_iccqw"/></g>`,
		"fallback": "kubai-line:petri-dish",
	});
}

export default Component;
