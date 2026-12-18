import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/js5s-ccxh.css';
import '../../css/e/eg3n22bwi.css';
import '../../css/r/r_kav2vns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="js5s-ccxh"/><path class="eg3n22bwi"/><path class="r_kav2vns"/></g>`,
		"fallback": "kubai-line:candle",
	});
}

export default Component;
