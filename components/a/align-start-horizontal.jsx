import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ot3_9wrpj.css';
import '../../css/j/je5izgxar.css';
import '../../css/e/eb8ft5b-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ot3_9wrpj"/><path class="je5izgxar"/><path class="eb8ft5b-s"/></g>`,
		"fallback": "kubai-line:align-start-horizontal",
	});
}

export default Component;
