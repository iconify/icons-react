import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3wf8fh6s.css';
import '../../css/z/za76xtbez.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3wf8fh6s"/><path class="za76xtbez"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:expand-ai",
	});
}

export default Component;
