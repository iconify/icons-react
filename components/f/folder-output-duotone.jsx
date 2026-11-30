import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaiezibnj.css';
import '../../css/i/igx4x0blx.css';
import '../../css/i/iupl6tzhw.css';
import '../../css/h/hihch7ngz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaiezibnj"/><path class="igx4x0blx"/><path class="iupl6tzhw"/><path class="hihch7ngz"/></g>`,
		"fallback": "kineticons:folder-output-duotone",
	});
}

export default Component;
