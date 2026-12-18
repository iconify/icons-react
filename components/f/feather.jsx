import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgo7ns1vr.css';
import '../../css/p/pceskpb1f.css';
import '../../css/c/cpw2_5blw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgo7ns1vr"/><path class="pceskpb1f"/><path class="cpw2_5blw"/></g>`,
		"fallback": "biskit:feather",
	});
}

export default Component;
