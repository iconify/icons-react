import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gre1xx5ji.css';
import '../../css/r/rurphfddz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gre1xx5ji"/><path class="rurphfddz"/></g>`,
		"fallback": "fmicon:video-square-broken",
	});
}

export default Component;
