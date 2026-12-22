import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ykvy2x0-u.css';
import '../../css/k/k8j6wtbpa.css';
import '../../css/j/jc_whlbih.css';
import '../../css/t/t2k8rbbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ykvy2x0-u"/><path class="k8j6wtbpa"/><path class="jc_whlbih"/><path class="t2k8rbbae"/></g>`,
		"fallback": "matita:file-diff",
	});
}

export default Component;
