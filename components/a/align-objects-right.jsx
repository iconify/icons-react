import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrvt89b-j.css';
import '../../css/s/sib7o3bip.css';
import '../../css/s/s0sbzrbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mrvt89b-j"/><path class="sib7o3bip"/><path class="s0sbzrbpb"/></g>`,
		"fallback": "biskit:align-objects-right",
	});
}

export default Component;
