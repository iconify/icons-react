import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ah9s1bcom.css';
import '../../css/n/n4bnh7lfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ah9s1bcom"/><path class="n4bnh7lfu"/></g>`,
		"fallback": "kubai-line:overline",
	});
}

export default Component;
