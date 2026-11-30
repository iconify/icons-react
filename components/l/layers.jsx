import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eoowpkx7i.css';
import '../../css/y/yq75rzbmq.css';
import '../../css/w/wwyvoboyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eoowpkx7i"/><path class="yq75rzbmq"/><path class="wwyvoboyw"/></g>`,
		"fallback": "kubai-line:layers",
	});
}

export default Component;
