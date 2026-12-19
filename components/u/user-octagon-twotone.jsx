import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sf4t1nbks.css';
import '../../css/q/qq6m98bpu.css';
import '../../css/c/cht7w9b9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sf4t1nbks"/><path class="qq6m98bpu"/><path class="cht7w9b9l"/></g>`,
		"fallback": "fmicon:user-octagon-twotone",
	});
}

export default Component;
