import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fd4uwg1ds.css';
import '../../css/g/gf_2sumgx.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fd4uwg1ds"/><path class="gf_2sumgx"/></g>`,
		"fallback": "pullo:timer-slash-duotone",
	});
}

export default Component;
