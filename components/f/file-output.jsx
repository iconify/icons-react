import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d6fq131cb.css';
import '../../css/p/p_r5_u4jv.css';
import '../../css/k/kfup5-qlx.css';
import '../../css/k/kuq1hbb8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="d6fq131cb"/><path class="p_r5_u4jv"/><path class="kfup5-qlx"/><path class="kuq1hbb8t"/></g>`,
		"fallback": "matita:file-output",
	});
}

export default Component;
