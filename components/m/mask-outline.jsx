import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a0xozyo-k.css';
import '../../css/v/vse_fkmea.css';
import '../../css/r/r5_px9bzx.css';
import '../../css/n/n9yd6tbza.css';
import '../../css/y/yz80xtbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a0xozyo-k"/><path class="vse_fkmea"/><path class="r5_px9bzx"/><path class="n9yd6tbza"/><path class="yz80xtbba"/></g>`,
		"fallback": "fmicon:mask-outline",
	});
}

export default Component;
