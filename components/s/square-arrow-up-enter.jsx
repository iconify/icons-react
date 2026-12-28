import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wijkm9c4d.css';
import '../../css/e/enzayna4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wijkm9c4d"/><path class="enzayna4j"/></g>`,
		"fallback": "vadivam:square-arrow-up-enter",
	});
}

export default Component;
