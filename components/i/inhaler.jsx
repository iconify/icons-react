import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sdjbrqbbi.css';
import '../../css/v/v9r2r5rjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sdjbrqbbi"/><path class="v9r2r5rjd"/></g>`,
		"fallback": "kubai-line:inhaler",
	});
}

export default Component;
