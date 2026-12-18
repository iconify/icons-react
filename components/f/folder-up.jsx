import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p05b5rbrc.css';
import '../../css/p/pv165b9hq.css';
import '../../css/t/tlo0y1gep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p05b5rbrc"/><path class="pv165b9hq"/><path class="tlo0y1gep"/></g>`,
		"fallback": "kubai-line:folder-up",
	});
}

export default Component;
