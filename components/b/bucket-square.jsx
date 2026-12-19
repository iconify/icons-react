import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6cj2frrm.css';
import '../../css/j/j5zvzo6ee.css';
import '../../css/s/sw3uv3bzf.css';
import '../../css/j/j58lbob9q.css';
import '../../css/v/v2cmpqgbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v6cj2frrm"/><path class="j5zvzo6ee"/><path class="sw3uv3bzf"/><path class="j58lbob9q"/><path class="v2cmpqgbf"/></g>`,
		"fallback": "fmicon:bucket-square",
	});
}

export default Component;
