import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/p/pe8bpybli.css';
import '../../css/k/kv7h6muaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><rect class="pe8bpybli"/><path class="kv7h6muaa"/><line x1="15" x2="18.5" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:https",
	});
}

export default Component;
