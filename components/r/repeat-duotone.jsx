import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/omuwbsekl.css';
import '../../css/t/ts6po0kms.css';
import '../../css/g/g3l2nnb4v.css';
import '../../css/l/lsaeuybgr.css';
import '../../css/v/v10oi5b1u.css';
import '../../css/g/g4oc1-b5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="omuwbsekl"/><path class="ts6po0kms"/></g><path class="g3l2nnb4v"/><path class="lsaeuybgr"/><path class="v10oi5b1u"/><path class="g4oc1-b5e"/></g>`,
		"fallback": "fmicon:repeat-duotone",
	});
}

export default Component;
