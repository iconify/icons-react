import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u_7widbko.css';
import '../../css/m/m3n3lpn2f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u_7widbko"/><path class="m3n3lpn2f"/></g>`,
		"fallback": "pullo:alarm-slash-duotone",
	});
}

export default Component;
