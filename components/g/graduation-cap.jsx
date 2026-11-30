import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qt1hvubdz.css';
import '../../css/z/zvqiann_g.css';
import '../../css/d/d4q_hsb9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qt1hvubdz"/><path class="zvqiann_g"/><path class="d4q_hsb9i"/></g>`,
		"fallback": "kubai-line:graduation-cap",
	});
}

export default Component;
