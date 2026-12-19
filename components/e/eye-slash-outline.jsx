import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/myql-szcy.css';
import '../../css/j/jm3_u1bfn.css';
import '../../css/q/qdpc87gvl.css';
import '../../css/n/nv8fvybvx.css';
import '../../css/p/pym83gbcr.css';
import '../../css/x/xdt1e9n4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="myql-szcy"/><path class="jm3_u1bfn"/><path class="qdpc87gvl"/><path class="nv8fvybvx"/><path class="pym83gbcr"/><path class="xdt1e9n4l"/></g>`,
		"fallback": "fmicon:eye-slash-outline",
	});
}

export default Component;
