import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk83wvqkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kk83wvqkz"/><line x1="9" x2="14.5" y1="12" y2="6.5"/><line x1="9.5" x2="15" y1="17" y2="11.5"/></g>`,
		"fallback": "nodo:screen-protector",
	});
}

export default Component;
