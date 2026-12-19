import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/grromq3au.css';
import '../../css/g/gre1xx5ji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="grromq3au"/><path class="gre1xx5ji"/></g>`,
		"fallback": "fmicon:airplane-square-broken",
	});
}

export default Component;
