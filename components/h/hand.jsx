import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yyc3631dv.css';
import '../../css/n/nsgwplbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yyc3631dv"/><path class="nsgwplbqi"/></g>`,
		"fallback": "kubai-line:hand",
	});
}

export default Component;
