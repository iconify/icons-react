import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d7dc137mh.css';
import '../../css/v/vtpsa5pvj.css';
import '../../css/v/vx95cdixa.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d7dc137mh"/><path class="vtpsa5pvj"/><path class="vx95cdixa"/><path class="h-3eqtbix"/></g>`,
		"fallback": "kubai-line:layers-minus",
	});
}

export default Component;
