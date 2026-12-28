import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gypx9rbsj.css';
import '../../css/x/xpb0pqbdj.css';
import '../../css/z/zej1jnb8s.css';
import '../../css/k/k7gwa632g.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gypx9rbsj"/><path class="xpb0pqbdj"/><path class="zej1jnb8s"/><path class="k7gwa632g"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:playlist-ai",
	});
}

export default Component;
