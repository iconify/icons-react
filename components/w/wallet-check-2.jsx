import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zd30uqhln.css';
import '../../css/c/ctr4xsb8m.css';
import '../../css/w/w9gl3obap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zd30uqhln"/><path class="ctr4xsb8m"/><path class="w9gl3obap"/></g>`,
		"fallback": "biskit:wallet-check-2",
	});
}

export default Component;
