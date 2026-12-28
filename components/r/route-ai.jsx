import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b-fhz_bor.css';
import '../../css/h/hqb71gbvp.css';
import '../../css/l/lar8y_gsx.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b-fhz_bor"/><path class="hqb71gbvp"/><path class="lar8y_gsx"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:route-ai",
	});
}

export default Component;
