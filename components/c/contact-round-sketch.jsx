import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wdxvvrb1b.css';
import '../../css/n/n8jf6uv2z.css';
import '../../css/j/jz5zsxbnw.css';
import '../../css/l/lgl-uvbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wdxvvrb1b"/><path class="n8jf6uv2z wm-k"/><path class="jz5zsxbnw wm-k"/><path class="lgl-uvbki wm-a"/></g>`,
		"fallback": "withicons:contact-round-sketch",
	});
}

export default Component;
