import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a0ujmdbpx.css';
import '../../css/z/zxv5qj2lk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a0ujmdbpx"/><path class="zxv5qj2lk"/></g>`,
		"fallback": "kubai-line:list-minus",
	});
}

export default Component;
