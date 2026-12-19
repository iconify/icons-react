import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fyohemx9i.css';
import '../../css/q/qi7w6kbxt.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fyohemx9i"/><path class="qi7w6kbxt"/><path class="uvukslrpe"/></g>`,
		"fallback": "fmicon:avalanche-avax-broken",
	});
}

export default Component;
