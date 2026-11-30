import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hzu_ovqst.css';
import '../../css/h/hsf6h8rze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hzu_ovqst"/><path class="hsf6h8rze"/></g>`,
		"fallback": "kubai-line:cuboid",
	});
}

export default Component;
