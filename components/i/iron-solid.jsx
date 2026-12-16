import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b11iixb_z.css';
import '../../css/j/j65_rf1-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b11iixb_z wm-k"/><path class="j65_rf1-g wm-a"/></g>`,
		"fallback": "withicons:iron-solid",
	});
}

export default Component;
