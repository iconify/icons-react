import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c5zvuxb3f.css';
import '../../css/z/zl70wyrxy.css';
import '../../css/m/mmxs79trd.css';
import '../../css/p/psnzg2b2c.css';
import '../../css/l/lmr5ycb9f.css';
import '../../css/a/as67_lbtd.css';
import '../../css/c/cmfe6044w.css';
import '../../css/b/blkilxu7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c5zvuxb3f"/><path class="zl70wyrxy"/><path class="mmxs79trd"/><path class="psnzg2b2c"/><path class="lmr5ycb9f"/><path class="as67_lbtd"/><path class="cmfe6044w"/><path class="blkilxu7a"/></g>`,
		"fallback": "fmicon:driving-bulk",
	});
}

export default Component;
