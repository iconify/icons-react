import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/p/pr-uqeb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.5 0 0 .5 6 6)" class="pr-uqeb3x"/></g>`,
		"fallback": "kubai-line:play-circle",
	});
}

export default Component;
