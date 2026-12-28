import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/ztptjlblu.css';
import '../../css/a/aekyf3bir.css';
import '../../css/z/zjvmym0qh.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ztptjlblu"/><path class="aekyf3bir"/><path class="zjvmym0qh"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:code-ai",
	});
}

export default Component;
