import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bjf325b_f.css';
import '../../css/a/asdz-u81i.css';
import '../../css/l/l85p7cc9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bjf325b_f"/><rect class="asdz-u81i"/><circle class="l85p7cc9k"/><line x1="6" x2="6" y1="17" y2="19.5"/><line x1="18" x2="18" y1="17" y2="19.5"/></g>`,
		"fallback": "nodo:set-top-box",
	});
}

export default Component;
