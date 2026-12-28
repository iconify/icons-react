import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qkvl2m3lf.css';
import '../../css/k/kv4pzvbhh.css';
import '../../css/x/x1f58ab9q.css';
import '../../css/p/psiyw_36o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qkvl2m3lf"/><path class="kv4pzvbhh"/><path class="x1f58ab9q"/><path class="psiyw_36o"/></g>`,
		"fallback": "kubai-line:replace-all",
	});
}

export default Component;
