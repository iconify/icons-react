import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkvjs2kro.css';
import '../../css/y/y477leqxa.css';
import '../../css/g/g_gjp6bze.css';
import '../../css/a/ao03tcbtz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkvjs2kro"/><line x1="6.5" x2="12" y1="7" y2="7"/><line x1="6.5" x2="10.5" y1="10.5" y2="10.5"/><line x1="6.5" x2="9" y1="14" y2="14"/><rect class="y477leqxa"/><path class="g_gjp6bze"/><line x1="16.5" x2="16.5" y1="14" y2="21"/><path class="ao03tcbtz"/></g>`,
		"fallback": "nodo:gift-registry",
	});
}

export default Component;
