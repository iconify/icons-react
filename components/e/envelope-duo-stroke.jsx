import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7h8rlif.css';
import '../../css/m/m95ibccvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sv7h8rlif"/><path class="m95ibccvh"/>`,
		"fallback": "pikaicons:envelope-duo-stroke",
	});
}

export default Component;
