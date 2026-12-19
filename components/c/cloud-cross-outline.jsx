import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i8ct9gb0o.css';
import '../../css/i/i9ede2bif.css';
import '../../css/j/jwbzipj2t.css';
import '../../css/z/ziv4ur4pi.css';
import '../../css/s/sv5wzwbww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i8ct9gb0o"/><path class="i9ede2bif"/><path class="jwbzipj2t"/><path class="ziv4ur4pi"/><path class="sv5wzwbww"/></g>`,
		"fallback": "fmicon:cloud-cross-outline",
	});
}

export default Component;
