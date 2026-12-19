import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/y/ycd_3tmsn.css';
import '../../css/l/l0foj6d0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vdsuo_7cs"/><path class="ycd_3tmsn"/><path class="l0foj6d0m"/></g>`,
		"fallback": "fmicon:export-3",
	});
}

export default Component;
