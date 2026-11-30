import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/k/kkmgl3b2d.css';
import '../../css/f/f7299m29s.css';
import '../../css/s/s7z5qybuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="kkmgl3b2d"/><path class="f7299m29s"/><path class="s7z5qybuj"/></g>`,
		"fallback": "kineticons:vegan-duotone",
	});
}

export default Component;
