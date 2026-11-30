import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ye_5qxb-q.css';
import '../../css/q/qnmuotblz.css';
import '../../css/h/hnf_vhgzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ye_5qxb-q"/><path class="qnmuotblz"/><path class="hnf_vhgzr"/></g>`,
		"fallback": "kubai-line:folder-minus",
	});
}

export default Component;
