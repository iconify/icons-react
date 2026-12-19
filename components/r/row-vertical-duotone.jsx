import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o_jj_nb7h.css';
import '../../css/o/obpcdsbwu.css';
import '../../css/w/wq3omobhe.css';
import '../../css/f/f6ws07l8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o_jj_nb7h"/><path class="obpcdsbwu"/></g><path class="wq3omobhe"/><path class="f6ws07l8s"/></g>`,
		"fallback": "fmicon:row-vertical-duotone",
	});
}

export default Component;
