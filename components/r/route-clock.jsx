import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btua857bl.css';
import '../../css/g/g38jmdb2i.css';
import '../../css/u/uu9huvb6i.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="btua857bl"/><circle class="g38jmdb2i"/><path class="uu9huvb6i"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:route-clock",
	});
}

export default Component;
