import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n2gwj9b2x.css';
import '../../css/t/t9vny28ww.css';
import '../../css/r/rvtuvmt4n.css';
import '../../css/t/to-g7feek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n2gwj9b2x"/><path class="t9vny28ww"/><path class="rvtuvmt4n"/><path class="n2gwj9b2x"/><path class="to-g7feek"/></g>`,
		"fallback": "kineticons:factory-duotone",
	});
}

export default Component;
