import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etspeac7a.css';
import '../../css/u/udpd98u6k.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="etspeac7a"/><path class="udpd98u6k"/><path class="idia3yrow"/></g>`,
		"fallback": "kubai-line:shopping-bag-plus",
	});
}

export default Component;
