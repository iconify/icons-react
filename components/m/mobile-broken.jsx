import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ynl-19bec.css';
import '../../css/q/q8hrzrbjh.css';
import '../../css/f/fp3ltsh0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ynl-19bec"/><path class="q8hrzrbjh"/><path class="fp3ltsh0v"/></g>`,
		"fallback": "fmicon:mobile-broken",
	});
}

export default Component;
