import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/g/gvc15xb0x.css';
import '../../css/o/okc5sxege.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="gvc15xb0x wm-k"/><path class="okc5sxege wm-a"/></g>`,
		"fallback": "withicons:air-vent-gloss",
	});
}

export default Component;
