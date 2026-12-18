import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i35y3rbrl.css';
import '../../css/n/nbelesbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i35y3rbrl"/><path class="nbelesbbi"/></g>`,
		"fallback": "biskit:heart-crack",
	});
}

export default Component;
