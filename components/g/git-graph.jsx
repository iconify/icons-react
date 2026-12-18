import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wqaa-ybup.css';
import '../../css/n/n493a6bax.css';
import '../../css/m/mwskapbuk.css';
import '../../css/t/t46ca4bhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wqaa-ybup"/><path class="n493a6bax"/><path class="mwskapbuk"/><path class="t46ca4bhb"/></g>`,
		"fallback": "kubai-line:git-graph",
	});
}

export default Component;
