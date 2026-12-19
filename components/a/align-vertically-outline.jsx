import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ixym3bc2c.css';
import '../../css/o/or-jut4ie.css';
import '../../css/g/gt3d_kbhd.css';
import '../../css/z/zwvbwqcxa.css';
import '../../css/e/ehv4om2wx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ixym3bc2c"/><path class="or-jut4ie"/><path class="gt3d_kbhd"/><path class="zwvbwqcxa"/><path class="ehv4om2wx"/></g>`,
		"fallback": "fmicon:align-vertically-outline",
	});
}

export default Component;
