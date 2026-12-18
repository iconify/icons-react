import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q318z9b4u.css';
import '../../css/n/n5wy86m8y.css';
import '../../css/p/pv8on2k0y.css';
import '../../css/q/qcm4adcvu.css';
import '../../css/v/v5a40ably.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q318z9b4u"/><path class="n5wy86m8y"/><path class="pv8on2k0y"/><path class="qcm4adcvu"/><path class="v5a40ably"/></g>`,
		"fallback": "biskit:git-fork",
	});
}

export default Component;
