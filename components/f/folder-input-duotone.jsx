import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/egbgqdboa.css';
import '../../css/z/zut48rrpj.css';
import '../../css/i/iupl6tzhw.css';
import '../../css/m/mrzimhbad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="egbgqdboa"/><path class="zut48rrpj"/><path class="iupl6tzhw"/><path class="mrzimhbad"/></g>`,
		"fallback": "kineticons:folder-input-duotone",
	});
}

export default Component;
