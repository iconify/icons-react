import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a92o76wzm.css';
import '../../css/s/sgkuiw5-n.css';
import '../../css/z/zcgr4rbxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a92o76wzm"/><path class="sgkuiw5-n"/><path class="zcgr4rbxt"/></g>`,
		"fallback": "biskit:align-bottom",
	});
}

export default Component;
