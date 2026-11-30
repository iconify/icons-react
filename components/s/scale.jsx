import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hcag9vbvx.css';
import '../../css/n/no_58jbyb.css';
import '../../css/f/fjnw7-s9j.css';
import '../../css/w/w-ug63bgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hcag9vbvx"/><path class="no_58jbyb"/><path class="fjnw7-s9j"/><path class="w-ug63bgk"/></g>`,
		"fallback": "kubai-line:scale",
	});
}

export default Component;
