import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xkn9cb_sp.css';
import '../../css/f/fr8x_hgrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xkn9cb_sp"/><path class="fr8x_hgrx"/></g>`,
		"fallback": "kubai-line:inspect",
	});
}

export default Component;
