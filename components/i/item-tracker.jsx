import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jot967bog.css';
import '../../css/q/q3fu18byt.css';
import '../../css/n/n5zs5v8jv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jot967bog"/><path class="q3fu18byt"/><path class="n5zs5v8jv"/></g>`,
		"fallback": "kubai-line:item-tracker",
	});
}

export default Component;
