import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z_q55zxpb.css';
import '../../css/i/iojd88byz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z_q55zxpb"/><path class="iojd88byz"/></g>`,
		"fallback": "kubai-line:hand-grab",
	});
}

export default Component;
