import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o_jj_nb7h.css';
import '../../css/c/c21d7gbbn.css';
import '../../css/w/wq3omobhe.css';
import '../../css/e/efmqyiqmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o_jj_nb7h"/><path class="c21d7gbbn"/></g><path class="wq3omobhe"/><path class="efmqyiqmt"/></g>`,
		"fallback": "fmicon:fatrows-duotone",
	});
}

export default Component;
