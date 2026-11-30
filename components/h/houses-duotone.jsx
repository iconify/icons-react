import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/shauc7bcc.css';
import '../../css/t/thewtbbsb.css';
import '../../css/w/w6w64fb2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="shauc7bcc"/><path class="thewtbbsb"/><path class="shauc7bcc"/><path class="w6w64fb2i"/></g>`,
		"fallback": "kineticons:houses-duotone",
	});
}

export default Component;
