import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/puf__-qcg.css';
import '../../css/u/ux1f_-bbj.css';
import '../../css/j/j9vsk2b8a.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="puf__-qcg"/><path class="ux1f_-bbj"/><path class="j9vsk2b8a"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:function-ai",
	});
}

export default Component;
