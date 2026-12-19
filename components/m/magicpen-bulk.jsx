import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/di1u6hbde.css';
import '../../css/r/r647vcc5s.css';
import '../../css/s/skr7mhw0p.css';
import '../../css/r/rzk50nlaz.css';
import '../../css/l/lah-1bczj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="di1u6hbde"/><path class="r647vcc5s"/><path class="skr7mhw0p"/><path class="rzk50nlaz"/><path class="lah-1bczj"/></g>`,
		"fallback": "fmicon:magicpen-bulk",
	});
}

export default Component;
