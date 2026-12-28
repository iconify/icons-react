import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xoyte-edm.css';
import '../../css/n/ng7nmvrkq.css';
import '../../css/r/rtsw41__t.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xoyte-edm"/><path class="ng7nmvrkq"/><path class="rtsw41__t"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:factory-ai",
	});
}

export default Component;
