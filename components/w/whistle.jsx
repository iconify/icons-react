import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/ftf3gxvif.css';
import '../../css/v/vfjjivetc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ftf3gxvif"/><path class="vfjjivetc"/></g>`,
		"fallback": "kubai-line:whistle",
	});
}

export default Component;
