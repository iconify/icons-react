import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/seff0dbul.css';
import '../../css/w/wo9f1mw-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="seff0dbul"/><path class="wo9f1mw-i"/></g>`,
		"fallback": "fmicon:health-broken",
	});
}

export default Component;
