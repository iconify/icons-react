import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qj2q1v78j.css';
import '../../css/u/u71kfp5ux.css';
import '../../css/p/p0ue4wbua.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qj2q1v78j"/><path class="u71kfp5ux"/><path class="p0ue4wbua"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:layout-grid-ai",
	});
}

export default Component;
