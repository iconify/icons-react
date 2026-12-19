import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycd_3tmsn.css';
import '../../css/s/sgly_2jbe.css';
import '../../css/t/thqu6wrlm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ycd_3tmsn"/><path class="sgly_2jbe"/><path class="thqu6wrlm"/></g>`,
		"fallback": "fmicon:export-4",
	});
}

export default Component;
