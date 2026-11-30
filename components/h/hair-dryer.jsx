import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p5batsdru.css';
import '../../css/l/l59a3fbcp.css';
import '../../css/k/ky3-w1blj.css';
import '../../css/z/zgl3iikrg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p5batsdru"/><path class="l59a3fbcp"/><path class="ky3-w1blj"/><path class="zgl3iikrg"/></g>`,
		"fallback": "kubai-duotone:hair-dryer",
	});
}

export default Component;
