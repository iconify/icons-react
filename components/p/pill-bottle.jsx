import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wvhw-9ben.css';
import '../../css/f/fw6yvccdg.css';
import '../../css/d/d2stz4bqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wvhw-9ben"/><path class="fw6yvccdg"/><path class="d2stz4bqv"/></g>`,
		"fallback": "kubai-line:pill-bottle",
	});
}

export default Component;
