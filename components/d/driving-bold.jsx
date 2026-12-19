import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c5zvuxb3f.css';
import '../../css/z/zl70wyrxy.css';
import '../../css/m/mmxs79trd.css';
import '../../css/n/nkmnzi_an.css';
import '../../css/e/eks6lz91n.css';
import '../../css/h/hec-_kbfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c5zvuxb3f"/><path class="zl70wyrxy"/><path class="mmxs79trd"/><path class="nkmnzi_an"/><path class="eks6lz91n"/><path class="hec-_kbfx"/></g>`,
		"fallback": "fmicon:driving-bold",
	});
}

export default Component;
