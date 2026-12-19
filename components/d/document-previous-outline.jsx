import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xy3cwdb4r.css';
import '../../css/x/xyy0oqb7p.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/j/jf55bgb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xy3cwdb4r"/><path class="xyy0oqb7p"/><path class="g56bh1bhs"/><path class="jf55bgb_a"/></g>`,
		"fallback": "fmicon:document-previous-outline",
	});
}

export default Component;
