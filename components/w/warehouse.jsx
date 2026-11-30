import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fdjv_vamf.css';
import '../../css/p/ps0caxzmi.css';
import '../../css/c/cjvzj2bzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fdjv_vamf"/><path class="ps0caxzmi"/><path class="cjvzj2bzv"/></g>`,
		"fallback": "kubai-line:warehouse",
	});
}

export default Component;
