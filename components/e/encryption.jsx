import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vb0owj15o.css';
import '../../css/l/lsqjti3ii.css';
import '../../css/n/nf145y9kv.css';
import '../../css/n/na089c1zs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vb0owj15o"/><path class="lsqjti3ii"/><rect class="nf145y9kv"/><path class="na089c1zs"/></g>`,
		"fallback": "nodo:encryption",
	});
}

export default Component;
