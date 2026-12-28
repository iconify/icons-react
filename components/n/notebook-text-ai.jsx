import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v-8obdj6i.css';
import '../../css/j/jle-35tdx.css';
import '../../css/p/pq_06vbqm.css';
import '../../css/g/g8u14obqh.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v-8obdj6i"/><path class="jle-35tdx"/><path class="pq_06vbqm"/><path class="g8u14obqh"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:notebook-text-ai",
	});
}

export default Component;
