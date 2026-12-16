import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xarw8ab9i.css';
import '../../css/i/i1vrlvdmd.css';
import '../../css/s/sjovlxqqy.css';
import '../../css/s/ssu6uql4m.css';
import '../../css/d/dojqznbwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow xarw8ab9i"/><path class="i1vrlvdmd"/><path class="sjovlxqqy"/><path class="ssu6uql4m"/><path class="dojqznbwp"/></g>`,
		"fallback": "withicons-retro:arrow-big-right",
	});
}

export default Component;
