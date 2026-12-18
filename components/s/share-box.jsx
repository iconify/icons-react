import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyt_8rbjn.css';
import '../../css/b/b_kgmabli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tyt_8rbjn"/><line x1="12" x2="12" y1="3.5" y2="14.5"/><path class="b_kgmabli"/></g>`,
		"fallback": "nodo:share-box",
	});
}

export default Component;
