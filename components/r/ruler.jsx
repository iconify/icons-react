import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rcua4dbrj.css';
import '../../css/c/cyxd8rb5q.css';
import '../../css/y/yqe1y4b9d.css';
import '../../css/t/tldhyvbbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rcua4dbrj"/><path class="cyxd8rb5q"/><path class="yqe1y4b9d"/><path class="tldhyvbbn"/></g>`,
		"fallback": "kubai-line:ruler",
	});
}

export default Component;
