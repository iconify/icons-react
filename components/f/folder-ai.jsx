import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o99y0bb0p.css';
import '../../css/p/pv165b9hq.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o99y0bb0p"/><path class="pv165b9hq"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:folder-ai",
	});
}

export default Component;
