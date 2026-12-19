import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/ta4se0wkt.css';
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
		"content": `<g class="cuyn6tgcc"><path class="ta4se0wkt"/><path class="tunie4otz"/><path class="hp9jxgk4f"/></g>`,
		"fallback": "fmicon:document-copy-bold",
	});
}

export default Component;
