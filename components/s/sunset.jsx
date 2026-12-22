import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3n0ydboy.css';
import '../../css/v/vzp-_nb5s.css';
import '../../css/p/pp53k-bqg.css';
import '../../css/x/x9worbbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n3n0ydboy"/><path class="vzp-_nb5s"/><path class="pp53k-bqg"/><path class="x9worbbby"/></g>`,
		"fallback": "kubai-line:sunset",
	});
}

export default Component;
