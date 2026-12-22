import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f9s0etbdg.css';
import '../../css/g/goagqmbvz.css';
import '../../css/y/ykzq49bzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f9s0etbdg"/><path class="goagqmbvz"/><path class="ykzq49bzg"/></g>`,
		"fallback": "kubai-line:cloud-fog",
	});
}

export default Component;
