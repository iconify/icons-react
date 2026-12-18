import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dwsvgab7t.css';
import '../../css/l/lfptsq4gc.css';
import '../../css/d/dwu6fdceq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dwsvgab7t"/><path class="lfptsq4gc"/><path class="dwu6fdceq"/></g>`,
		"fallback": "kubai-line:tree",
	});
}

export default Component;
