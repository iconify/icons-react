import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/n8a098lkb.css';
import '../../css/a/ate5hjbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="n8a098lkb"/><path class="ate5hjbri wm-a"/></g>`,
		"fallback": "withicons:tram-front-solid",
	});
}

export default Component;
