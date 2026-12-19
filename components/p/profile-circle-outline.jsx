import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hma1v313d.css';
import '../../css/c/clyrtr65n.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hma1v313d"/><path class="clyrtr65n"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:profile-circle-outline",
	});
}

export default Component;
