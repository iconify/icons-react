import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hgas245sp.css';
import '../../css/i/in8tevbnh.css';
import '../../css/m/mzhpalfhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hgas245sp"/><path class="in8tevbnh"/><path class="mzhpalfhe"/></g>`,
		"fallback": "kubai-line:cup-soda",
	});
}

export default Component;
