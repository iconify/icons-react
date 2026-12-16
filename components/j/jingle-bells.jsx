import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pca356kem.css';
import '../../css/m/mpta5zg1v.css';
import '../../css/y/yzg88kcoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pca356kem wm-k"/><path class="mpta5zg1v wm-a"/><path class="wm-s yzg88kcoq"/></g>`,
		"fallback": "withicons:jingle-bells",
	});
}

export default Component;
