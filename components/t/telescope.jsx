import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mdr0bf79w.css';
import '../../css/f/fz0io9buc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mdr0bf79w"/><path class="fz0io9buc"/></g>`,
		"fallback": "vadivam:telescope",
	});
}

export default Component;
