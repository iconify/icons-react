import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/o/ob6zbf2fd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.48 0 0 .48 6.24 6.24)" class="ob6zbf2fd"/></g>`,
		"fallback": "kubai-line:circle-arrow-up-right",
	});
}

export default Component;
