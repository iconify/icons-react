import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rizhbdw2i.css';
import '../../css/i/i92z91bld.css';
import '../../css/m/mm5y3-lax.css';
import '../../css/r/r3zdu25pr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rizhbdw2i"/><path class="i92z91bld"/><path class="mm5y3-lax"/><path class="r3zdu25pr"/></g>`,
		"fallback": "kubai-line:rubber-stamp",
	});
}

export default Component;
