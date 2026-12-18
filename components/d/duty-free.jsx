import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukg-n4b5n.css';
import '../../css/k/kwya4xbxg.css';
import '../../css/r/rqh6smbrw.css';
import '../../css/i/iydqbxlni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ukg-n4b5n"/><path class="kwya4xbxg"/><circle class="rqh6smbrw"/><circle class="iydqbxlni"/><line x1="15" x2="9" y1="11.75" y2="17.75"/></g>`,
		"fallback": "nodo:duty-free",
	});
}

export default Component;
