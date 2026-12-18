import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/h/hijprrbwc.css';
import '../../css/k/kev41-b3i.css';
import '../../css/w/w959qsbvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="hijprrbwc"/><path class="kev41-b3i"/><path class="w959qsbvf"/></g>`,
		"fallback": "biskit:mail-favorite",
	});
}

export default Component;
