import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/itx3qnt6r.css';
import '../../css/v/vsz0y9bfc.css';
import '../../css/d/dg5doyb_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="itx3qnt6r"/><path class="vsz0y9bfc"/><line x1="7" x2="19.5" y1="17.5" y2="17.5"/><path class="dg5doyb_s"/></g>`,
		"fallback": "nodo:decimal-increase",
	});
}

export default Component;
