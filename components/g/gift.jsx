import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qduswbbnw.css';
import '../../css/s/sybrfbjlx.css';
import '../../css/b/bxr2h2bnz.css';
import '../../css/m/mm2k92jdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qduswbbnw"/><path class="sybrfbjlx"/><path class="bxr2h2bnz"/><path class="mm2k92jdj"/></g>`,
		"fallback": "kubai-line:gift",
	});
}

export default Component;
