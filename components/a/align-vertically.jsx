import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qfdztwb0c.css';
import '../../css/n/n-v6dob5i.css';
import '../../css/c/cdb4w90-y.css';
import '../../css/s/shzkooeed.css';
import '../../css/y/yqvbezeso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qfdztwb0c"/><path class="n-v6dob5i"/><path class="cdb4w90-y"/><path class="shzkooeed"/><path class="yqvbezeso"/></g>`,
		"fallback": "biskit:align-vertically",
	});
}

export default Component;
