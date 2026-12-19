import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m7ig-oy-g.css';
import '../../css/c/ceo3nwbas.css';
import '../../css/d/dxhadunkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m7ig-oy-g"/><path class="ceo3nwbas"/><path class="dxhadunkb"/></g>`,
		"fallback": "fmicon:messages-broken",
	});
}

export default Component;
