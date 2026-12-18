import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3cm-kb9m.css';
import '../../css/t/tpl1vgssy.css';
import '../../css/b/bmb8xubrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3cm-kb9m"/><path class="tpl1vgssy"/><path class="bmb8xubrq"/></g>`,
		"fallback": "kubai-line:save-all",
	});
}

export default Component;
