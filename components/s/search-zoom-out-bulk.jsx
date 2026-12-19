import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eif0vcb7q.css';
import '../../css/h/hvsnwtp1r.css';
import '../../css/j/jud_pkbyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eif0vcb7q"/><path class="hvsnwtp1r"/><path class="jud_pkbyg"/></g>`,
		"fallback": "fmicon:search-zoom-out-bulk",
	});
}

export default Component;
