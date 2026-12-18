import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gigkccbkd.css';
import '../../css/y/ydmuakven.css';
import '../../css/m/mexzolbel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gigkccbkd"/><path class="ydmuakven"/><path class="mexzolbel"/></g>`,
		"fallback": "kubai-line:fitness-band",
	});
}

export default Component;
