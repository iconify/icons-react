import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1kb27bwr.css';
import '../../css/w/wghpo9zqf.css';
import '../../css/n/njqgqq38p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1kb27bwr"/><path class="wghpo9zqf"/><path class="njqgqq38p"/></g>`,
		"fallback": "biskit:coins",
	});
}

export default Component;
