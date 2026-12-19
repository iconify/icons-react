import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zck8y_b9y.css';
import '../../css/m/mb3g9cc9a.css';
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
		"content": `<g class="cuyn6tgcc"><path class="zck8y_b9y"/><path class="mb3g9cc9a"/><path class="no8alkdck"/><path class="v15l1cfpy"/></g>`,
		"fallback": "fmicon:convertshape-2-bulk",
	});
}

export default Component;
