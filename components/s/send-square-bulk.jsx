import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ur8eqnrlv.css';
import '../../css/z/zr7_3cbhf.css';
import '../../css/a/apbmuxbju.css';
import '../../css/r/rjvs7abbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ur8eqnrlv"/><path clip-rule="evenodd" class="zr7_3cbhf"/><path clip-rule="evenodd" class="apbmuxbju"/><path clip-rule="evenodd" class="rjvs7abbm"/></g>`,
		"fallback": "fmicon:send-square-bulk",
	});
}

export default Component;
