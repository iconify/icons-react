import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v0g2bb87v.css';
import '../../css/b/b20hsqbmn.css';
import '../../css/o/oajxu3bxp.css';
import '../../css/j/jqqaabbnp.css';
import '../../css/n/ngi12obiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v0g2bb87v"/><path class="b20hsqbmn"/><path class="oajxu3bxp"/><path class="jqqaabbnp"/><path class="ngi12obiy"/></g>`,
		"fallback": "kineticons:voicemail-filled",
	});
}

export default Component;
