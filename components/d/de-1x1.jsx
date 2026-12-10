import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dpka80ssx.css';
import '../../css/f/fox9vr5aw.css';
import '../../css/o/oipyclrof.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dpka80ssx"/><path class="fox9vr5aw"/><path class="oipyclrof"/>`,
		"fallback": "flag:de-1x1",
	});
}

export default Component;
