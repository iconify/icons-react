import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/b/b0vcxeb0z.css';
import '../../css/a/a8w-etbmh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="b0vcxeb0z"/><path class="a8w-etbmh"/></g>`,
		"fallback": "kubai-duotone:gauge",
	});
}

export default Component;
