import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pjn9m8byz.css';
import '../../css/p/p_ueak1ny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pjn9m8byz"/><path class="p_ueak1ny"/></g>`,
		"fallback": "kubai-line:cloud-backup",
	});
}

export default Component;
