import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzhlzz8gw.css';
import '../../css/n/nmngjvd6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzhlzz8gw"/><path class="nmngjvd6c"/></g>`,
		"fallback": "biskit:brush",
	});
}

export default Component;
