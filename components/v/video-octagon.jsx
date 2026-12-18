import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f9gbmwy4o.css';
import '../../css/b/b-n8jybyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="f9gbmwy4o"/><path class="b-n8jybyg"/></g>`,
		"fallback": "biskit:video-octagon",
	});
}

export default Component;
