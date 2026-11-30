import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/euya0_blj.css';
import '../../css/x/xrjy309bc.css';
import '../../css/t/th955qmvc.css';
import '../../css/o/ozce_77ku.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="euya0_blj"/><path class="xrjy309bc"/><path class="th955qmvc"/><path class="ozce_77ku"/></g>`,
		"fallback": "kubai-duotone:car-front",
	});
}

export default Component;
