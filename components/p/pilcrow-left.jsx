import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vxeygzbuk.css';
import '../../css/b/bctr0rsoe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vxeygzbuk"/><path class="bctr0rsoe"/></g>`,
		"fallback": "kubai-line:pilcrow-left",
	});
}

export default Component;
