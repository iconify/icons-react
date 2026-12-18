import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aq84b1bss.css';
import '../../css/u/uyc__wbkt.css';
import '../../css/q/q4bv1xbiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aq84b1bss"/><circle class="uyc__wbkt"/><line x1="3" x2="15" y1="10.75" y2="10.75"/><line x1="15" x2="20" y1="13.5" y2="13.5"/><line x1="18" x2="18" y1="13.5" y2="18"/><circle class="q4bv1xbiz"/></g>`,
		"fallback": "nodo:trailer",
	});
}

export default Component;
