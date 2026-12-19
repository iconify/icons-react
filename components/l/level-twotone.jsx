import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw1dnsbaa.css';
import '../../css/s/sl60t0j2f.css';
import '../../css/q/qufhu4tsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw1dnsbaa"/><path class="sl60t0j2f"/><path class="qufhu4tsn"/></g>`,
		"fallback": "fmicon:level-twotone",
	});
}

export default Component;
