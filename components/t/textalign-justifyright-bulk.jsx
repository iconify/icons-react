import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/a/aoz5lcbiw.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/p/p0egymq1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="aoz5lcbiw"/><path class="p5yhjj79m"/><path class="p0egymq1h"/></g>`,
		"fallback": "fmicon:textalign-justifyright-bulk",
	});
}

export default Component;
