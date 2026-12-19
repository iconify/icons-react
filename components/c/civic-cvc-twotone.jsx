import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/x/xve9c1b1t.css';
import '../../css/r/rgv5hobrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="xve9c1b1t"/><path class="rgv5hobrd"/></g>`,
		"fallback": "fmicon:civic-cvc-twotone",
	});
}

export default Component;
