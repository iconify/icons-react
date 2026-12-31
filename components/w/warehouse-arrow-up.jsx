import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sxxg-kbqj.css';
import '../../css/a/ayv95rbwz.css';
import '../../css/n/n908lcbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sxxg-kbqj"/><path class="ayv95rbwz"/><path class="n908lcbls"/></g>`,
		"fallback": "lucide:warehouse-arrow-up",
	});
}

export default Component;
