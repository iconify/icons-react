import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mvv_gchap.css';
import '../../css/h/hnggdwb2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mvv_gchap"/><path class="hnggdwb2f"/></g>`,
		"fallback": "fmicon:eye-bold",
	});
}

export default Component;
