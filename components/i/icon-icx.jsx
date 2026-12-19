import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ax51nbblf.css';
import '../../css/a/a_3amabng.css';
import '../../css/u/u-b-pkb0v.css';
import '../../css/p/pte2s6brv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ax51nbblf"/><path class="a_3amabng"/><path class="u-b-pkb0v"/><path class="pte2s6brv"/></g>`,
		"fallback": "fmicon:icon-icx",
	});
}

export default Component;
