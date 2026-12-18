import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rmr24lb9c.css';
import '../../css/s/sgit19u-y.css';
import '../../css/m/m9zkh0v4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rmr24lb9c"/><path class="sgit19u-y"/><path class="m9zkh0v4x"/></g>`,
		"fallback": "biskit:bowl",
	});
}

export default Component;
