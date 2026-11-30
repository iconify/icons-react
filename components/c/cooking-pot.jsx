import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iflhnubeg.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/f/f1v0jdepg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iflhnubeg"/><path class="whl4dtb6n"/><path class="f1v0jdepg"/></g>`,
		"fallback": "kubai-line:cooking-pot",
	});
}

export default Component;
