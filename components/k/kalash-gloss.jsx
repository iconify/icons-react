import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/il7fmylry.css';
import '../../css/x/x2fgeubeg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="il7fmylry wm-k"/><path class="wm-a x2fgeubeg"/></g>`,
		"fallback": "withicons:kalash-gloss",
	});
}

export default Component;
