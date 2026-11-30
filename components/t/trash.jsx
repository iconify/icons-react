import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c5enpdu7s.css';
import '../../css/u/u8fr-nbpc.css';
import '../../css/h/hmx15mbuy.css';
import '../../css/n/nfd9gzewb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c5enpdu7s"/><path class="u8fr-nbpc"/><path class="hmx15mbuy"/><path class="nfd9gzewb"/></g>`,
		"fallback": "kubai-line:trash",
	});
}

export default Component;
