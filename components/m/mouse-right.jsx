import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h-ktve2pz.css';
import '../../css/p/papn-550i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h-ktve2pz"/><path class="papn-550i"/></g>`,
		"fallback": "vadivam:mouse-right",
	});
}

export default Component;
