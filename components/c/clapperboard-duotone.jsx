import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zg--k6bai.css';
import '../../css/p/pls-9jzhq.css';
import '../../css/t/tj8ahr5ix.css';
import '../../css/h/h5rnf2m9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zg--k6bai"/><path class="pls-9jzhq"/><path class="tj8ahr5ix"/><path class="zg--k6bai"/><path class="pls-9jzhq"/><path class="h5rnf2m9q"/></g>`,
		"fallback": "kineticons:clapperboard-duotone",
	});
}

export default Component;
