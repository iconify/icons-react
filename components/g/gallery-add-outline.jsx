import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/c/cps50plhq.css';
import '../../css/r/rcxy_lwou.css';
import '../../css/z/zql93sbsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="cps50plhq"/><path class="rcxy_lwou"/><path class="zql93sbsi"/></g>`,
		"fallback": "fmicon:gallery-add-outline",
	});
}

export default Component;
