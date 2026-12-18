import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wxcab0mgu.css';
import '../../css/w/wuhq8esdh.css';
import '../../css/j/j49_hco9k.css';
import '../../css/u/ucd5nr6yu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wxcab0mgu"/><path class="wuhq8esdh"/><path class="j49_hco9k"/><path class="ucd5nr6yu"/></g>`,
		"fallback": "kubai-line:stopwatch",
	});
}

export default Component;
