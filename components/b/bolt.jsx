import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bnwjim6mz.css';
import '../../css/t/tozjpmj5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bnwjim6mz"/><line x1="10" x2="10" y1="3" y2="7.5"/><line x1="14" x2="14" y1="3" y2="7.5"/><path class="tozjpmj5m"/><line x1="9.75" x2="14.25" y1="11.25" y2="10.5"/><line x1="9.75" x2="14.25" y1="14.75" y2="14"/><line x1="9.75" x2="14.25" y1="18.25" y2="17.5"/></g>`,
		"fallback": "nodo:bolt",
	});
}

export default Component;
