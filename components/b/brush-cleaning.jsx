import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/ql0detb6m.css';
import '../../css/q/qdxjuibua.css';
import '../../css/l/ltzmm3yev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ql0detb6m"/><path class="qdxjuibua"/><path class="ltzmm3yev"/></g>`,
		"fallback": "kubai-line:brush-cleaning",
	});
}

export default Component;
