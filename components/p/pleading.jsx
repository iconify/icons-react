import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/b/b6bz4kjfo.css';
import '../../css/l/la-ihnesj.css';
import '../../css/l/l0sh2rdoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="7.5" x2="10.25" y1="6.75" y2="5.5"/><line x1="16.5" x2="13.75" y1="6.75" y2="5.5"/><circle class="b6bz4kjfo"/><circle class="la-ihnesj"/><path class="l0sh2rdoq"/></g>`,
		"fallback": "nodo:pleading",
	});
}

export default Component;
