import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mrwn-jbjf.css';
import '../../css/n/nb83adckh.css';
import '../../css/g/g5ajq46_u.css';
import '../../css/d/d049wuh6f.css';
import '../../css/d/d2ep9obfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="mrwn-jbjf wm-shadow"/><path class="nb83adckh wm-shadow"/><path class="g5ajq46_u"/><path class="d049wuh6f"/><path class="d2ep9obfo"/></g>`,
		"fallback": "withicons-brutal:hand-coins",
	});
}

export default Component;
