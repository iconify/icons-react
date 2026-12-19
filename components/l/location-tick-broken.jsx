import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/whkzxccne.css';
import '../../css/x/x26uvrb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="whkzxccne"/><path class="x26uvrb9t"/></g>`,
		"fallback": "fmicon:location-tick-broken",
	});
}

export default Component;
