import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zppevnbvv.css';
import '../../css/u/ue5t4bb4b.css';
import '../../css/e/eivdrjb0b.css';
import '../../css/v/vm3wgtb-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zppevnbvv"/><path class="ue5t4bb4b"/><path class="eivdrjb0b"/><path class="vm3wgtb-y"/></g>`,
		"fallback": "kubai-line:mail-warning",
	});
}

export default Component;
