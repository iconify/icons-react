import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gciwe_b7d.css';
import '../../css/f/fp0ye6m-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gciwe_b7d"/><path class="fp0ye6m-n"/></g>`,
		"fallback": "fmicon:video-octagon-broken",
	});
}

export default Component;
