import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yn-9b1bfz.css';
import '../../css/g/gpiyrynph.css';
import '../../css/i/it019acgo.css';
import '../../css/t/t_axbdm5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yn-9b1bfz"/><path class="gpiyrynph"/><path class="it019acgo"/><path class="t_axbdm5f"/></g>`,
		"fallback": "kubai-line:speech",
	});
}

export default Component;
