import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/m/mj7cy_vgr.css';
import '../../css/e/emfob5byl.css';
import '../../css/h/hem7a_bhx.css';
import '../../css/q/qkg3rqzqg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="mj7cy_vgr"/><path class="emfob5byl"/><path class="hem7a_bhx"/><path class="qkg3rqzqg"/></g>`,
		"fallback": "kubai-duotone:power-bank",
	});
}

export default Component;
