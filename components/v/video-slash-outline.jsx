import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hebmc5lqe.css';
import '../../css/m/m4fc4ibpc.css';
import '../../css/a/a65ttgbec.css';
import '../../css/l/lwmluybuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hebmc5lqe"/><path class="m4fc4ibpc"/><path class="a65ttgbec"/><path class="lwmluybuu"/></g>`,
		"fallback": "fmicon:video-slash-outline",
	});
}

export default Component;
