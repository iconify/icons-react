import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wl3s47etz.css';
import '../../css/a/ad-2tubmp.css';
import '../../css/o/oquh6j5yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wl3s47etz"/><path class="ad-2tubmp"/><path class="oquh6j5yh"/></g>`,
		"fallback": "kubai-line:cocktail",
	});
}

export default Component;
