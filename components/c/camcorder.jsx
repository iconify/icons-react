import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x5asam56o.css';
import '../../css/v/vlfpssodi.css';
import '../../css/v/vim38pb2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x5asam56o"/><circle class="vlfpssodi"/><circle class="vim38pb2v"/></g>`,
		"fallback": "lucide:camcorder",
	});
}

export default Component;
