import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gv7je3wbh.css';
import '../../css/y/yn3k5nh-d.css';
import '../../css/h/h9u29_gup.css';
import '../../css/f/ffhwlhb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gv7je3wbh"/><path class="yn3k5nh-d"/><path class="h9u29_gup"/><path class="ffhwlhb7e"/></g>`,
		"fallback": "kubai-line:blood-pressure",
	});
}

export default Component;
