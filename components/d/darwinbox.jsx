import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rrn-hco_p.css';
import '../../css/g/gcvl64byv.css';
import '../../css/p/pfntsrb6v.css';
import '../../css/e/e49jpib3p.css';
import '../../css/b/bkw5jqb_c.css';
import '../../css/m/mno_7lbkb.css';
import '../../css/g/g0stkfbsr.css';
import '../../css/g/g5751vb6d.css';

const viewBox = {"width":1024,"height":236};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rrn-hco_p"/><path class="gcvl64byv"/><path class="pfntsrb6v"/><path class="e49jpib3p"/><path class="bkw5jqb_c"/><path class="mno_7lbkb"/><path class="g0stkfbsr"/><path class="g5751vb6d"/>`,
		"fallback": "thesvg-color:darwinbox",
	});
}

export default Component;
