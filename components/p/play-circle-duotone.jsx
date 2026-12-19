import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ekis3tbxk.css';
import '../../css/l/lwi5nqb5n.css';
import '../../css/j/jfoy63bxk.css';
import '../../css/v/vuljru-ii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ekis3tbxk"/><path class="lwi5nqb5n"/></g><path class="jfoy63bxk"/><path class="vuljru-ii"/></g>`,
		"fallback": "fmicon:play-circle-duotone",
	});
}

export default Component;
