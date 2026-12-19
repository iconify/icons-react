import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dpgj43pgm.css';
import '../../css/a/aw-a4qbdh.css';
import '../../css/x/xltv5l6oc.css';
import '../../css/f/fn3bu_3lm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dpgj43pgm"/><path class="aw-a4qbdh"/><path class="xltv5l6oc"/><path class="fn3bu_3lm"/></g>`,
		"fallback": "fmicon:profile-2user",
	});
}

export default Component;
