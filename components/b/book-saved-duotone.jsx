import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/x11kg6_ub.css';
import '../../css/d/ds1ie8b9h.css';
import '../../css/a/azytxvbrm.css';
import '../../css/b/bu3uqgn7a.css';
import '../../css/n/nkd0dtb-i.css';
import '../../css/o/oopu1absj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="x11kg6_ub"/><path class="ds1ie8b9h"/><path class="azytxvbrm"/></g><path class="bu3uqgn7a"/><path class="nkd0dtb-i"/><path class="oopu1absj"/></g>`,
		"fallback": "fmicon:book-saved-duotone",
	});
}

export default Component;
