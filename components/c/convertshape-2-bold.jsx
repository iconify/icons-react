import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/h/hzulycs9k.css';
import '../../css/n/no8alkdck.css';
import '../../css/v/v15l1cfpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n4kvwgnll"/><path class="hzulycs9k"/><path class="no8alkdck"/><path class="v15l1cfpy"/></g>`,
		"fallback": "fmicon:convertshape-2-bold",
	});
}

export default Component;
