import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xr234nb9b.css';
import '../../css/w/whibp2hhy.css';
import '../../css/j/jdyokex8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xr234nb9b"/><path class="whibp2hhy"/><path class="jdyokex8s"/></g>`,
		"fallback": "kubai-line:sofa",
	});
}

export default Component;
