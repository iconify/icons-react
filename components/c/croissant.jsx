import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uq_ug3sil.css';
import '../../css/p/p18i1c4kh.css';
import '../../css/o/obc795b1t.css';
import '../../css/n/nboz8cbzu.css';
import '../../css/c/cql2z13kv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="uq_ug3sil"/><path class="p18i1c4kh"/><path class="obc795b1t"/><path class="nboz8cbzu"/><path class="cql2z13kv"/></g>`,
		"fallback": "matita:croissant",
	});
}

export default Component;
