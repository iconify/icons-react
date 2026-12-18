import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hv_2w5b2m.css';
import '../../css/p/pv165b9hq.css';
import '../../css/s/saa0bxhgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hv_2w5b2m"/><path class="pv165b9hq"/><path class="saa0bxhgk"/></g>`,
		"fallback": "kubai-line:folder-check",
	});
}

export default Component;
