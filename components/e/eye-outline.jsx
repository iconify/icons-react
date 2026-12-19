import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tcoovxb4j.css';
import '../../css/a/acf1xlbrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tcoovxb4j"/><path class="acf1xlbrt"/></g>`,
		"fallback": "fmicon:eye-outline",
	});
}

export default Component;
