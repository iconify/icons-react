import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/btpy_-g3r.css';
import '../../css/f/feh20ib3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="btpy_-g3r"/><path class="feh20ib3v"/></g>`,
		"fallback": "lucide:volcano",
	});
}

export default Component;
