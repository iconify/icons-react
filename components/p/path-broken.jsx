import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ty-qsq-rp.css';
import '../../css/g/gfk8eid7m.css';
import '../../css/j/jr4-s7bmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ty-qsq-rp"/><path class="gfk8eid7m"/><path class="jr4-s7bmh"/></g>`,
		"fallback": "fmicon:path-broken",
	});
}

export default Component;
