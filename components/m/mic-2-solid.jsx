import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/v/vucd00bxl.css';
import '../../css/g/goxqpqbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="vucd00bxl"/><path class="goxqpqbjv wm-a"/></g>`,
		"fallback": "withicons:mic-2-solid",
	});
}

export default Component;
