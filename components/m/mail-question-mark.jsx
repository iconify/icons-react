import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zntzd-bxe.css';
import '../../css/k/kyms2ckrn.css';
import '../../css/k/ky6gepblh.css';
import '../../css/v/vm3wgtb-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zntzd-bxe"/><path class="kyms2ckrn"/><path class="ky6gepblh"/><path class="vm3wgtb-y"/></g>`,
		"fallback": "kubai-line:mail-question-mark",
	});
}

export default Component;
