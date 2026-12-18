import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dpuo7tbuo.css';
import '../../css/m/m7r8ebbdl.css';
import '../../css/u/uv3n59k1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dpuo7tbuo"/><path class="m7r8ebbdl"/><path class="uv3n59k1s"/></g>`,
		"fallback": "kubai-line:fireplace",
	});
}

export default Component;
