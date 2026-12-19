import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/thqu6wrlm.css';
import '../../css/r/ry3iv-6lf.css';
import '../../css/c/c5k3abslx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="thqu6wrlm"/><path class="ry3iv-6lf"/><path class="c5k3abslx"/></g>`,
		"fallback": "fmicon:edit",
	});
}

export default Component;
