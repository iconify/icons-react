import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r7ekhwf_o.css';
import '../../css/u/usqas0bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r7ekhwf_o"/><path class="usqas0bsz"/></g>`,
		"fallback": "lucide:shield-arrow-right-enter",
	});
}

export default Component;
