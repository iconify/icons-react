import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pox8rhbgq.css';
import '../../css/u/uzo23dagg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pox8rhbgq"/><path class="uzo23dagg"/></g>`,
		"fallback": "fmicon:profile-broken",
	});
}

export default Component;
