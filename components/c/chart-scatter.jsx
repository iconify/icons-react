import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/p/pqu3srbga.css';
import '../../css/n/nhps7iygw.css';
import '../../css/h/hki8jqahs.css';
import '../../css/h/htm5qgb2l.css';
import '../../css/x/xravmyy_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xc-pvggcc"/><path class="pqu3srbga"/><path class="nhps7iygw"/><path class="hki8jqahs"/><path class="htm5qgb2l"/><path class="xravmyy_v"/></g>`,
		"fallback": "kubai-line:chart-scatter",
	});
}

export default Component;
