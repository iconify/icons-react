import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ckywuq0gw.css';
import '../../css/h/h5yttlbry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ckywuq0gw"/><path class="h5yttlbry"/></g>`,
		"fallback": "lucide:bug-x",
	});
}

export default Component;
