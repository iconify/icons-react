import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/onvhrmb9o.css';
import '../../css/n/n50da4bal.css';
import '../../css/w/wpdo1ob5u.css';
import '../../css/r/ry3lhn1-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="onvhrmb9o"/><path class="n50da4bal"/><path class="wpdo1ob5u"/><path class="ry3lhn1-a"/></g>`,
		"fallback": "biskit:award-3",
	});
}

export default Component;
