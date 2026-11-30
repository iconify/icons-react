import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/riira9pvx.css';
import '../../css/l/le55sybqk.css';
import '../../css/o/odu51tbkx.css';
import '../../css/n/nrw1tbcax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="riira9pvx"/><path class="le55sybqk"/><path class="odu51tbkx"/><path class="riira9pvx"/><path class="nrw1tbcax"/><path class="le55sybqk"/><path class="odu51tbkx"/></g>`,
		"fallback": "kineticons:bezier-duotone",
	});
}

export default Component;
