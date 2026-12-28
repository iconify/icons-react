import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n2e8-abel.css';
import '../../css/g/ga6bvbblz.css';
import '../../css/z/zx7e-wb5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n2e8-abel"/><path class="ga6bvbblz"/><path class="zx7e-wb5m"/></g>`,
		"fallback": "kubai-line:store",
	});
}

export default Component;
