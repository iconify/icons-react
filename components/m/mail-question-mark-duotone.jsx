import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cp99wib-m.css';
import '../../css/f/fsppn6b1e.css';
import '../../css/s/sigei6ulc.css';
import '../../css/k/k8_ao_byi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cp99wib-m"/><path class="fsppn6b1e"/><path class="sigei6ulc"/><path class="k8_ao_byi"/></g>`,
		"fallback": "lucide-extended:mail-question-mark-duotone",
	});
}

export default Component;
