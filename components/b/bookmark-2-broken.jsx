import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/unfvwdbgz.css';
import '../../css/p/pukyptemi.css';
import '../../css/p/peeybkbwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="unfvwdbgz"/><path class="pukyptemi"/><path class="peeybkbwv"/></g>`,
		"fallback": "fmicon:bookmark-2-broken",
	});
}

export default Component;
