import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qsjormb7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="qsjormb7f"/><line x1="9.75" x2="9.75" y1="12" y2="14.25"/><line x1="9.75" x2="9.75" y1="17.25" y2="19.5"/><line x1="14.25" x2="14.25" y1="8.5" y2="10.17"/><line x1="14.25" x2="14.25" y1="13.17" y2="14.83"/><line x1="14.25" x2="14.25" y1="17.83" y2="19.5"/><line x1="18.75" x2="18.75" y1="5" y2="6.38"/><line x1="18.75" x2="18.75" y1="9.38" y2="10.75"/><line x1="18.75" x2="18.75" y1="13.75" y2="15.13"/><line x1="18.75" x2="18.75" y1="18.13" y2="19.5"/></g>`,
		"fallback": "nodo:signal-zero",
	});
}

export default Component;
