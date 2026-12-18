import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r877v19hb.css';
import '../../css/f/f_eo4cbpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r877v19hb"/><path class="f_eo4cbpw"/></g>`,
		"fallback": "kubai-line:ethernet-port",
	});
}

export default Component;
