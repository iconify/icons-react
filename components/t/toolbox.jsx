import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p1mqbobfz.css';
import '../../css/k/kmlppibpt.css';
import '../../css/v/v1e_8z7wy.css';
import '../../css/a/aehm00bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="p1mqbobfz"/><path class="kmlppibpt"/><path class="v1e_8z7wy"/><path class="aehm00bmi"/></g>`,
		"fallback": "kubai-line:toolbox",
	});
}

export default Component;
