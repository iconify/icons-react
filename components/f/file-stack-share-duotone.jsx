import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ao9dcsbkw.css';
import '../../css/m/mtd3j-poz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ao9dcsbkw secondary"/><path class="mtd3j-poz primary"/></g>`,
		"fallback": "iconaut:file-stack-share-duotone",
	});
}

export default Component;
