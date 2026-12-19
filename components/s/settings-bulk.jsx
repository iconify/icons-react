import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/asxa1kb_x.css';
import '../../css/r/rb4--xs-s.css';
import '../../css/v/v-m40j5_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="asxa1kb_x"/><path class="rb4--xs-s"/><path class="v-m40j5_w"/></g>`,
		"fallback": "fmicon:settings-bulk",
	});
}

export default Component;
