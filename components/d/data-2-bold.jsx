import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b0s3b55ni.css';
import '../../css/r/rhby84ipp.css';
import '../../css/o/oaj56ib0v.css';
import '../../css/t/tqqoyjbjl.css';
import '../../css/b/bw3k20ogo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b0s3b55ni"/><path class="rhby84ipp"/><path class="oaj56ib0v"/><path class="tqqoyjbjl"/><path class="bw3k20ogo"/></g>`,
		"fallback": "fmicon:data-2-bold",
	});
}

export default Component;
