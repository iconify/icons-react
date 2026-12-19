import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umop0tbdx.css';
import '../../css/n/nkkfvfbmb.css';
import '../../css/t/thqu6wrlm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umop0tbdx"/><path class="nkkfvfbmb"/><path class="thqu6wrlm"/></g>`,
		"fallback": "fmicon:import-4",
	});
}

export default Component;
