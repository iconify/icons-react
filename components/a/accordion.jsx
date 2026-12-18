import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ykx9hqbvx.css';
import '../../css/t/t5ozjzbir.css';
import '../../css/x/xu3-qhbzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ykx9hqbvx"/><rect class="t5ozjzbir"/><path class="xu3-qhbzw"/><line x1="6.5" x2="11.5" y1="16" y2="16"/></g>`,
		"fallback": "nodo:accordion",
	});
}

export default Component;
