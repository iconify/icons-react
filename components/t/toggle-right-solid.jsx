import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/p/pszotxrzc.css';
import '../../css/o/ork2vi3sr.css';
import '../../css/m/mr60onbll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="pszotxrzc"/><path class="ork2vi3sr wm-a"/><path class="mr60onbll wm-s"/></g>`,
		"fallback": "withicons:toggle-right-solid",
	});
}

export default Component;
