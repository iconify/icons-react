import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fvd8w4bwl.css';
import '../../css/r/rua1tkhaf.css';
import '../../css/z/z1t7zfbcx.css';
import '../../css/m/m2lr_kqup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fvd8w4bwl"/><path class="rua1tkhaf"/><path class="z1t7zfbcx"/><path class="m2lr_kqup"/></g>`,
		"fallback": "fmicon:brush-square-outline",
	});
}

export default Component;
