import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/awaz6_b2l.css';
import '../../css/m/m26p-qw_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="awaz6_b2l"/><path class="m26p-qw_p"/></g>`,
		"fallback": "biskit:ruler-cross-pen",
	});
}

export default Component;
