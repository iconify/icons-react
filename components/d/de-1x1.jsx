import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e1nhvobmk.css';
import '../../css/b/b3ohei4sn.css';
import '../../css/o/oipyclrof.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e1nhvobmk"/><path class="b3ohei4sn"/><path class="oipyclrof"/>`,
		"fallback": "flag:de-1x1",
	});
}

export default Component;
