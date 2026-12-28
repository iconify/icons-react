import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yr3o54bak.css';
import '../../css/f/fl4k0dbhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yr3o54bak"/><path class="fl4k0dbhr"/></g>`,
		"fallback": "vadivam:train-front-tunnel",
	});
}

export default Component;
