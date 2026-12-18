import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v613j_-ef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v613j_-ef"/>`,
		"fallback": "nodo:video-download",
	});
}

export default Component;
