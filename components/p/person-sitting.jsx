import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fg2cxxbkk.css';
import '../../css/i/isu7h-bmz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fg2cxxbkk"/><circle class="isu7h-bmz"/></g>`,
		"fallback": "lucide:person-sitting",
	});
}

export default Component;
