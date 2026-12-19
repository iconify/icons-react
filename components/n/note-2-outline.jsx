import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/a/a2fmc_bsz.css';
import '../../css/w/wpvynsdsx.css';
import '../../css/z/zujqoxqjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="a2fmc_bsz"/><path class="wpvynsdsx"/><path class="zujqoxqjr"/></g>`,
		"fallback": "fmicon:note-2-outline",
	});
}

export default Component;
