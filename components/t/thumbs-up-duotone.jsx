import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fvx4e4bpf.css';
import '../../css/w/wscznachz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fvx4e4bpf"/><path class="fvx4e4bpf"/><path class="wscznachz"/></g>`,
		"fallback": "kineticons:thumbs-up-duotone",
	});
}

export default Component;
