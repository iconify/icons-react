import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b7f6ryiuq.css';
import '../../css/g/gjtq48bji.css';
import '../../css/a/aqjj-vzda.css';
import '../../css/c/ceoxl_vsf.css';
import '../../css/t/t23hesynx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b7f6ryiuq"/><path class="gjtq48bji"/><path class="aqjj-vzda"/><path class="ceoxl_vsf"/><path class="t23hesynx"/></g>`,
		"fallback": "fmicon:shop-bulk",
	});
}

export default Component;
