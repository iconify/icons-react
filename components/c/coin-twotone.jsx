import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mka2hxb3d.css';
import '../../css/p/pu565ttxl.css';
import '../../css/b/b9_8h6boy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mka2hxb3d"/><path class="pu565ttxl"/><path class="b9_8h6boy"/></g>`,
		"fallback": "fmicon:coin-twotone",
	});
}

export default Component;
