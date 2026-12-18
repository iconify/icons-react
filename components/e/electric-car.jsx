import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r7z22wbiz.css';
import '../../css/m/m9nrudbxy.css';
import '../../css/y/yuyn37ibu.css';
import '../../css/e/ea8dwnbgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r7z22wbiz"/><line x1="9" x2="15" y1="19" y2="19"/><circle class="m9nrudbxy"/><circle class="yuyn37ibu"/><line x1="5.5" x2="18" y1="13.5" y2="13.5"/><line x1="11.5" x2="11.5" y1="9" y2="13.5"/><path class="ea8dwnbgc"/></g>`,
		"fallback": "nodo:electric-car",
	});
}

export default Component;
