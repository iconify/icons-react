import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsgiclbbz.css';
import '../../css/o/od4ec7bnk.css';
import '../../css/p/p6zcjbcxg.css';
import '../../css/f/f7ptcb-yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dsgiclbbz"/><path class="od4ec7bnk"/><path class="p6zcjbcxg"/><path class="f7ptcb-yc"/></g>`,
		"fallback": "fmicon:message-twotone",
	});
}

export default Component;
