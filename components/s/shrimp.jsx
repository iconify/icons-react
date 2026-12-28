import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zmd7h4dgg.css';
import '../../css/d/dp079bskq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zmd7h4dgg"/><path class="dp079bskq"/></g>`,
		"fallback": "vadivam:shrimp",
	});
}

export default Component;
