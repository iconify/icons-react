import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a0wpzdbcb.css';
import '../../css/j/jc0gxsbmk.css';
import '../../css/g/gzve81b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a0wpzdbcb"/><path class="jc0gxsbmk"/><path class="gzve81b6m"/></g>`,
		"fallback": "kubai-line:image-upscale",
	});
}

export default Component;
