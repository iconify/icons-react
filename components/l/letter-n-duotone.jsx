import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r3exfeb2n.css';
import '../../css/a/ajjyokb2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r3exfeb2n"/><path class="ajjyokb2r"/></g>`,
		"fallback": "kineticons:letter-n-duotone",
	});
}

export default Component;
