import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rprn-zbmj.css';
import '../../css/m/m-4bj4bxh.css';
import '../../css/d/dv5pw8bok.css';
import '../../css/d/dywotctnx.css';
import '../../css/o/ojjo8rbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rprn-zbmj"/><path class="m-4bj4bxh"/><path class="dv5pw8bok"/><path class="dywotctnx"/><path class="ojjo8rbew"/></g>`,
		"fallback": "fmicon:3d-cube-scan-bulk",
	});
}

export default Component;
