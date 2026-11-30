import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/i/i36n_dbln.css';
import '../../css/h/hwky8kb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wew0vnk_n"/><path class="i36n_dbln"/><path class="hwky8kb9f"/></g>`,
		"fallback": "kineticons:asterisk",
	});
}

export default Component;
