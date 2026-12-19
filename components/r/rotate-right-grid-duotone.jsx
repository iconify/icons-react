import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/x593s2b1w.css';
import '../../css/z/zk54bniag.css';
import '../../css/j/jd8jg1b6z.css';
import '../../css/l/l99r8bc-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="x593s2b1w"/><path class="zk54bniag"/></g><path class="jd8jg1b6z"/><path class="l99r8bc-f"/></g>`,
		"fallback": "fmicon:rotate-right-grid-duotone",
	});
}

export default Component;
