import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y4vmc6bfj.css';
import '../../css/c/c1e04zbpc.css';
import '../../css/r/r191odb0d.css';
import '../../css/z/z9bj3vboe.css';
import '../../css/u/uktfrobwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y4vmc6bfj"/><path class="c1e04zbpc"/><path class="r191odb0d"/><path class="z9bj3vboe"/><path class="uktfrobwx"/></g>`,
		"fallback": "kubai-line:waypoints",
	});
}

export default Component;
