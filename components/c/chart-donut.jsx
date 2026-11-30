import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pd9an3sgv.css';
import '../../css/b/b0dk7kbij.css';
import '../../css/d/d0m78ub6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pd9an3sgv"/><path class="b0dk7kbij"/><path class="d0m78ub6l"/></g>`,
		"fallback": "kubai-line:chart-donut",
	});
}

export default Component;
