import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wni9b1baj.css';
import '../../css/o/o_7eafbef.css';
import '../../css/n/n-89eby9a.css';
import '../../css/a/acixghbyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wni9b1baj"/><path class="o_7eafbef"/><path class="n-89eby9a"/><path class="acixghbyt"/></g>`,
		"fallback": "kineticons:volume-2-filled",
	});
}

export default Component;
