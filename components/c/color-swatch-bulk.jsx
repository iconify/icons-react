import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/le_y9uf0g.css';
import '../../css/x/xxwsh5bhc.css';
import '../../css/z/ztwkw5bdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="le_y9uf0g"/><path class="xxwsh5bhc"/><path class="ztwkw5bdy"/></g>`,
		"fallback": "fmicon:color-swatch-bulk",
	});
}

export default Component;
