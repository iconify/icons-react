import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p4dshbd-t.css';
import '../../css/z/zl3lhccdy.css';
import '../../css/c/ci_b5cbli.css';
import '../../css/h/h7wqe9wcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="p4dshbd-t"/><path class="zl3lhccdy"/><path class="ci_b5cbli"/><path class="h7wqe9wcf"/></g>`,
		"fallback": "fmicon:money-broken",
	});
}

export default Component;
