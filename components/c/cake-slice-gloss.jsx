import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g3d8azb4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g3d8azb4x"/>`,
		"fallback": "withicons:cake-slice-gloss",
	});
}

export default Component;
