import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xrjpqy8cl.css';
import '../../css/o/o4gnxybeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xrjpqy8cl"/><circle class="o4gnxybeb"/></g>`,
		"fallback": "lucide:users-round-plus",
	});
}

export default Component;
