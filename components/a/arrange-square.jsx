import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/o/orf6rcbgm.css';
import '../../css/x/xoz3ifx3s.css';
import '../../css/o/oh3bfxbot.css';
import '../../css/v/vp_rcsbfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="orf6rcbgm"/><path class="xoz3ifx3s"/><path class="oh3bfxbot"/><path class="vp_rcsbfv"/></g>`,
		"fallback": "fmicon:arrange-square",
	});
}

export default Component;
