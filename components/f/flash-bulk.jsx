import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mmgh7ud6i.css';
import '../../css/r/rc9sa_bfi.css';
import '../../css/n/n8mxx0bny.css';
import '../../css/l/l4fs5cnxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mmgh7ud6i"/><path class="rc9sa_bfi"/><path class="n8mxx0bny"/><path class="l4fs5cnxh"/></g>`,
		"fallback": "fmicon:flash-bulk",
	});
}

export default Component;
