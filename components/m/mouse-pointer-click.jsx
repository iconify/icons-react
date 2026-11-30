import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yach52roa.css';
import '../../css/z/zmymk_hon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yach52roa"/><path class="zmymk_hon"/></g>`,
		"fallback": "kubai-line:mouse-pointer-click",
	});
}

export default Component;
