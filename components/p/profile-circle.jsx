import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylukmgbqu.css';
import '../../css/r/rplzp55wr.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ylukmgbqu"/><path class="rplzp55wr"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:profile-circle",
	});
}

export default Component;
