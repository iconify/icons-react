import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/s/snb27bu9n.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/b/bst6w97ll.css';
import '../../css/c/cnk5au-5h.css';
import '../../css/c/cm1xs3b3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="snb27bu9n"/></g><path class="g7faa2bnd"/><path class="bst6w97ll"/><path class="cnk5au-5h"/><path class="cm1xs3b3n"/></g>`,
		"fallback": "fmicon:refresh-right-square-duotone",
	});
}

export default Component;
