import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r_scxm0_t.css';
import '../../css/a/a8835xb0o.css';
import '../../css/h/he4r7mznz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r_scxm0_t"/><path class="a8835xb0o"/><path class="he4r7mznz"/></g>`,
		"fallback": "fmicon:save-add-bulk",
	});
}

export default Component;
