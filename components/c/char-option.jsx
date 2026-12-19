import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tzgu6_ewy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tzgu6_ewy"/>`,
		"fallback": "qingicon:char-option",
	});
}

export default Component;
