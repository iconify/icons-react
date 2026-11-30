import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uez1ojb_x.css';
import '../../css/t/to4o9qb9x.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/d/dy5rzeb6i.css';
import '../../css/s/s5u3hnupm.css';
import '../../css/b/bzz34hdxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uez1ojb_x"/><path class="to4o9qb9x"/><path class="wy_vpedxn"/><path class="dy5rzeb6i"/><path class="s5u3hnupm"/><path class="bzz34hdxj"/></g>`,
		"fallback": "kubai-line:calendar-fold",
	});
}

export default Component;
