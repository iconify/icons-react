import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwz-49kwt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u74wdquhs.css';
import '../../css/b/b9dkwlbid.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dwz-49kwt"/><g class="n52mgrb1s"><path class="u74wdquhs"/><path class="b9dkwlbid"/></g><path class="q6yonubkm"/></g>`,
		"fallback": "fmicon:save-remove-twotone",
	});
}

export default Component;
