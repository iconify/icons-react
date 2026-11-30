import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z30-r2mbg.css';
import '../../css/z/zy-ty487v.css';
import '../../css/f/f_e5-vbxg.css';
import '../../css/j/jl2xbsjgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z30-r2mbg"/><path class="zy-ty487v"/><path class="f_e5-vbxg"/><path class="jl2xbsjgc"/></g>`,
		"fallback": "kubai-line:snail",
	});
}

export default Component;
