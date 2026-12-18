import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zz413hbju.css';
import '../../css/l/lrv7w3swy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zz413hbju"/><line x1="7.5" x2="6.75" y1="8" y2="8"/><line x1="8.82" x2="8.29" y1="4.82" y2="4.29"/><line x1="12" x2="12" y1="3.5" y2="2.75"/><line x1="15.18" x2="15.71" y1="4.82" y2="4.29"/><line x1="16.5" x2="17.25" y1="8" y2="8"/><line x1="15.18" x2="15.71" y1="11.18" y2="11.71"/><line x1="8.82" x2="8.29" y1="11.18" y2="11.71"/><path class="lrv7w3swy"/></g>`,
		"fallback": "nodo:heat-wave",
	});
}

export default Component;
