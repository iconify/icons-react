import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/y/y4qf1z6sa.css';
import '../../css/r/rmv723bef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="y4qf1z6sa"/><path class="rmv723bef"/></g>`,
		"fallback": "fmicon:celo-celo-twotone",
	});
}

export default Component;
