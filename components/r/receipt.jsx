import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/peh75q8cg.css';
import '../../css/l/lnmbjebjp.css';
import '../../css/m/m-v7cz7kd.css';
import '../../css/t/t4i5wyb0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="peh75q8cg"/><path class="lnmbjebjp"/><path class="m-v7cz7kd"/><path class="t4i5wyb0y"/></g>`,
		"fallback": "kubai-line:receipt",
	});
}

export default Component;
