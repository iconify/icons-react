import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e34otm9di.css';
import '../../css/i/iizceob8x.css';
import '../../css/r/rm09m_1hz.css';
import '../../css/g/go05w_b6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e34otm9di"/><path class="iizceob8x"/><path class="rm09m_1hz"/><path class="go05w_b6r"/></g>`,
		"fallback": "fmicon:link-2-bulk",
	});
}

export default Component;
