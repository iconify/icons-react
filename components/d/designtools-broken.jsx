import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/t/ttnwkdbfx.css';
import '../../css/f/f-4pnsbju.css';
import '../../css/b/bfn5fqu-t.css';
import '../../css/c/ccffw4bkd.css';
import '../../css/z/z2zd1i5xv.css';
import '../../css/h/hy0l1hbae.css';
import '../../css/k/k78163bjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ttnwkdbfx"/><path class="f-4pnsbju"/><path class="bfn5fqu-t"/><path class="ccffw4bkd"/><path class="z2zd1i5xv"/><path class="hy0l1hbae"/><path class="k78163bjy"/></g>`,
		"fallback": "fmicon:designtools-broken",
	});
}

export default Component;
