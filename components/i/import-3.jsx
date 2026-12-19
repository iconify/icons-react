import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/u/umop0tbdx.css';
import '../../css/n/nkkfvfbmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vdsuo_7cs"/><path class="umop0tbdx"/><path class="nkkfvfbmb"/></g>`,
		"fallback": "fmicon:import-3",
	});
}

export default Component;
