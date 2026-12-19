import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sw3u77b9v.css';
import '../../css/e/ec67nsb6n.css';
import '../../css/y/yuq9fonwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sw3u77b9v"/><path class="ec67nsb6n"/><path class="yuq9fonwi"/></g>`,
		"fallback": "fmicon:messages-twotone",
	});
}

export default Component;
