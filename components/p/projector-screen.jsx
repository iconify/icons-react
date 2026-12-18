import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kw43udbqn.css';
import '../../css/p/psdjbt8-c.css';
import '../../css/x/x924p783m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kw43udbqn"/><path class="psdjbt8-c"/><path class="x924p783m"/></g>`,
		"fallback": "kubai-line:projector-screen",
	});
}

export default Component;
