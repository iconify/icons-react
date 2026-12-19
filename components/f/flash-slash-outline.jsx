import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/llaspqb5n.css';
import '../../css/k/k06iqubtj.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="llaspqb5n"/><path class="k06iqubtj"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:flash-slash-outline",
	});
}

export default Component;
