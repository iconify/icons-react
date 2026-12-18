import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gypx9rbsj.css';
import '../../css/x/xpb0pqbdj.css';
import '../../css/z/zej1jnb8s.css';
import '../../css/n/ne3l_ab6c.css';
import '../../css/a/achfdccuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gypx9rbsj"/><path class="xpb0pqbdj"/><path class="zej1jnb8s"/><path class="ne3l_ab6c"/><path class="achfdccuv"/></g>`,
		"fallback": "kubai-line:playlist",
	});
}

export default Component;
