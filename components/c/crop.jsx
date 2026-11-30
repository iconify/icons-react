import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zq2c0d4nx.css';
import '../../css/e/ewvwezzjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zq2c0d4nx"/><path class="ewvwezzjb"/></g>`,
		"fallback": "kubai-line:crop",
	});
}

export default Component;
