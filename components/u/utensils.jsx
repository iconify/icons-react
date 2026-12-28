import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pymohmbqh.css';
import '../../css/m/mgxq_iaqv.css';
import '../../css/b/bpk42ubyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pymohmbqh"/><path class="mgxq_iaqv"/><path class="bpk42ubyu"/></g>`,
		"fallback": "kubai-line:utensils",
	});
}

export default Component;
