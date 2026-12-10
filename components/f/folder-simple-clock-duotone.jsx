import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qayqhdb_p.css';
import '../../css/i/io51pus1x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qayqhdb_p"/><path class="io51pus1x"/></g>`,
		"fallback": "pullo:folder-simple-clock-duotone",
	});
}

export default Component;
