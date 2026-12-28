import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/czej1bbdc.css';
import '../../css/h/hnb_oobsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="czej1bbdc"/><path class="hnb_oobsy"/></g>`,
		"fallback": "tabler:waves-3-up",
	});
}

export default Component;
