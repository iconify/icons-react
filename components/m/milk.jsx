import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/je7n-6izo.css';
import '../../css/u/ueliupbxy.css';
import '../../css/t/tlxkr7b5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="je7n-6izo"/><path class="ueliupbxy"/><path class="tlxkr7b5n"/></g>`,
		"fallback": "kubai-line:milk",
	});
}

export default Component;
