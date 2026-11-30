import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pp4xkbuwg.css';
import '../../css/t/tmpdpnbft.css';
import '../../css/z/zjo-au-9t.css';
import '../../css/g/gy81c_bze.css';
import '../../css/s/sxdqr3bbx.css';
import '../../css/e/e4h2q8xzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pp4xkbuwg"/><path class="tmpdpnbft"/><path class="zjo-au-9t"/><path class="gy81c_bze"/><path class="sxdqr3bbx"/><path class="e4h2q8xzs"/></g>`,
		"fallback": "kineticons:code-xml-duotone",
	});
}

export default Component;
