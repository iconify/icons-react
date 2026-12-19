import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/c/cphl2acbc.css';
import '../../css/c/c6xh6pbow.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="cphl2acbc"/><path class="c6xh6pbow"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:avalanche-avax-twotone",
	});
}

export default Component;
