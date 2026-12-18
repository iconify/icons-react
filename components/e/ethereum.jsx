import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zbi87db8d.css';
import '../../css/v/v27u8-bof.css';
import '../../css/m/m-zc_yb2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zbi87db8d"/><path class="v27u8-bof"/><path class="m-zc_yb2n"/></g>`,
		"fallback": "biskit:ethereum",
	});
}

export default Component;
