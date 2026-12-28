import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zze0_6bxh.css';
import '../../css/x/xwh_2abmh.css';
import '../../css/d/d79wdv-nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zze0_6bxh"/><path class="xwh_2abmh"/><path class="d79wdv-nn"/></g>`,
		"fallback": "kubai-line:book-minus",
	});
}

export default Component;
