import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/re9v27s3f.css';
import '../../css/d/d7wdkcmrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="re9v27s3f"/><path class="d7wdkcmrz"/></g>`,
		"fallback": "tabler:brand-hugging-face",
	});
}

export default Component;
