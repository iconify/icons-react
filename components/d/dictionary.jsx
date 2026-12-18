import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/c/chtd9q17r.css';
import '../../css/k/kml0zlddh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="chtd9q17r"/><line x1="10" x2="13" y1="10.5" y2="10.5"/><path class="kml0zlddh"/></g>`,
		"fallback": "nodo:dictionary",
	});
}

export default Component;
