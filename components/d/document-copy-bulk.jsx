import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iecun0b8k.css';
import '../../css/t/tunie4otz.css';
import '../../css/h/hp9jxgk4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iecun0b8k"/><path class="tunie4otz"/><path class="hp9jxgk4f"/></g>`,
		"fallback": "fmicon:document-copy-bulk",
	});
}

export default Component;
