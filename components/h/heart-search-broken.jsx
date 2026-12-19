import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kuatsebdd.css';
import '../../css/q/qd39h_brs.css';
import '../../css/w/wibkl7bvb.css';
import '../../css/q/qwuwo3dkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kuatsebdd"/><path class="qd39h_brs"/><path class="wibkl7bvb"/><path class="qwuwo3dkw"/></g>`,
		"fallback": "fmicon:heart-search-broken",
	});
}

export default Component;
