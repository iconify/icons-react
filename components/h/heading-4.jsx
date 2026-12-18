import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xxmxn0eem.css';
import '../../css/y/yx3m7zg7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xxmxn0eem"/><path class="yx3m7zg7z"/></g>`,
		"fallback": "kubai-line:heading-4",
	});
}

export default Component;
