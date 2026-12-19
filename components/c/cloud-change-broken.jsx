import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oktgkxbyg.css';
import '../../css/h/humjqabpo.css';
import '../../css/g/ghas9qadp.css';
import '../../css/s/srmdw2vfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oktgkxbyg"/><path class="humjqabpo"/><path class="ghas9qadp"/><path class="srmdw2vfw"/></g>`,
		"fallback": "fmicon:cloud-change-broken",
	});
}

export default Component;
