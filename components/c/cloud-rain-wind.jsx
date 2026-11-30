import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/h/h6165ccio.css';
import '../../css/r/r_1iz0gqi.css';
import '../../css/q/qohddvb3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="h6165ccio"/><path class="r_1iz0gqi"/><path class="qohddvb3z"/></g>`,
		"fallback": "kubai-line:cloud-rain-wind",
	});
}

export default Component;
