import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/okg_glqit.css';
import '../../css/k/kfmqemq5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="okg_glqit"/><path class="kfmqemq5g"/></g>`,
		"fallback": "kubai-line:case-upper",
	});
}

export default Component;
