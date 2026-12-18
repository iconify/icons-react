import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp0dtn-el.css';
import '../../css/k/k-6s3obsz.css';
import '../../css/f/f2wru62-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tp0dtn-el"/><rect class="k-6s3obsz"/><path class="f2wru62-s"/></g>`,
		"fallback": "nodo:lantern",
	});
}

export default Component;
