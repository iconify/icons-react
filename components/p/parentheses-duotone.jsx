import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ad7-4flch.css';
import '../../css/i/i9fbc7nvh.css';
import '../../css/c/c348frpub.css';
import '../../css/f/f5ix_3boh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ad7-4flch"/><path class="i9fbc7nvh"/><path class="c348frpub"/><path class="f5ix_3boh"/></g>`,
		"fallback": "kineticons:parentheses-duotone",
	});
}

export default Component;
