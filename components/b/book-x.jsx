import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqc3b4bvw.css';
import '../../css/n/nzb2abcxw.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aqc3b4bvw"/><path class="nzb2abcxw"/><path class="jhvqjybjh"/></g>`,
		"fallback": "kubai-line:book-x",
	});
}

export default Component;
