import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxw05tkfz.css';
import '../../css/f/fpe56tbzt.css';
import '../../css/n/nids_jbiz.css';
import '../../css/z/zlvyok8-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxw05tkfz"/><path class="fpe56tbzt"/><path class="nids_jbiz"/><path class="zlvyok8-a"/></g>`,
		"fallback": "kubai-line:palette",
	});
}

export default Component;
