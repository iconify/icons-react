import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ufvywebkz.css';
import '../../css/h/h7y44o-iu.css';
import '../../css/h/h06v5nbcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ufvywebkz"/><path class="h7y44o-iu"/><path class="h06v5nbcw"/></g>`,
		"fallback": "kubai-line:screwdriver",
	});
}

export default Component;
