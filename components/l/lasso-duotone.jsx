import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/p/pkrxv4k9a.css';
import '../../css/p/pv-hyjb6k.css';
import '../../css/z/z2kaosbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="pkrxv4k9a"/><path class="pv-hyjb6k"/><path class="z2kaosbtn"/></g>`,
		"fallback": "kineticons:lasso-duotone",
	});
}

export default Component;
