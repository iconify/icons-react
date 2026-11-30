import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iyl8ckb5g.css';
import '../../css/t/ttg452bci.css';
import '../../css/z/zkwf16bxx.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGUNXW2bfQ" clipPathUnits="userSpaceOnUse"><path class="iyl8ckb5g"/></clipPath></defs><path class="ttg452bci"/><g clip-path="url(#SVGUNXW2bfQ)"><path class="zkwf16bxx"/></g></g>`,
		"fallback": "kubai-duotone:mail",
	});
}

export default Component;
