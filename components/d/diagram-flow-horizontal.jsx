import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lm47cvpbz.css';
import '../../css/y/yxan58bzl.css';
import '../../css/q/qppy0zb2b.css';
import '../../css/h/hft939i-h.css';
import '../../css/j/j09ctgblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lm47cvpbz"/><path class="yxan58bzl"/><path class="qppy0zb2b"/><path class="hft939i-h"/><path class="j09ctgblu"/></g>`,
		"fallback": "kubai-line:diagram-flow-horizontal",
	});
}

export default Component;
