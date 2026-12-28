import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p9l8fuseg.css';
import '../../css/j/jm0krqbfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p9l8fuseg"/><path class="jm0krqbfw"/></g>`,
		"fallback": "vadivam:globe-ban",
	});
}

export default Component;
