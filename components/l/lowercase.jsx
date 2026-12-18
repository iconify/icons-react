import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/il3g_hzku.css';
import '../../css/i/iuqufcbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="il3g_hzku"/><line x1="10.5" x2="10.5" y1="11.5" y2="18.5"/><line x1="14" x2="14" y1="4" y2="18.5"/><circle class="iuqufcbvq"/></g>`,
		"fallback": "nodo:lowercase",
	});
}

export default Component;
