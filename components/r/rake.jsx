import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xzvaejbjp.css';
import '../../css/x/x2_p_nbuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xzvaejbjp"/><path class="x2_p_nbuy"/></g>`,
		"fallback": "kubai-line:rake",
	});
}

export default Component;
