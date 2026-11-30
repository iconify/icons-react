import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oot493b0r.css';
import '../../css/f/fsp10ybsu.css';
import '../../css/v/v10x3f8ed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oot493b0r"/><path class="fsp10ybsu"/><path class="v10x3f8ed"/></g>`,
		"fallback": "tabler:brain-ai",
	});
}

export default Component;
