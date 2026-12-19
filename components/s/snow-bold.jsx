import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tk0qy2bef.css';
import '../../css/p/pmkmriynz.css';
import '../../css/z/z1h90_ckz.css';
import '../../css/z/zl4bpvilk.css';
import '../../css/h/h4n5phbme.css';
import '../../css/n/nzpylpbjf.css';
import '../../css/n/nx3hk3bge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tk0qy2bef"/><path class="pmkmriynz"/><path class="z1h90_ckz"/><path class="zl4bpvilk"/><path class="h4n5phbme"/><path class="nzpylpbjf"/><path class="nx3hk3bge"/></g>`,
		"fallback": "fmicon:snow-bold",
	});
}

export default Component;
