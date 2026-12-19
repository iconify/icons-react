import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h6e9ixd0o.css';
import '../../css/p/p6072tb9r.css';
import '../../css/j/jm272eosa.css';
import '../../css/d/dt6xkj45f.css';
import '../../css/a/asxi5z9-g.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h6e9ixd0o"/><path class="p6072tb9r"/><path class="jm272eosa"/><path class="dt6xkj45f"/><path class="asxi5z9-g"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:figma-2-outline",
	});
}

export default Component;
