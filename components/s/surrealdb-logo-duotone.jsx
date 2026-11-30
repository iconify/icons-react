import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pno-gxlxi.css';
import '../../css/s/slcr1fbxk.css';
import '../../css/l/lpfvg885q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pno-gxlxi"><rect class="slcr1fbxk"/><path class="lpfvg885q"/></g>`,
		"fallback": "kineticons:surrealdb-logo-duotone",
	});
}

export default Component;
