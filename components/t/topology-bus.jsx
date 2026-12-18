import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avsft7bha.css';
import '../../css/l/lrr9i7btz.css';
import '../../css/z/z2h89r77a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="3" y1="10.25" y2="13.75"/><line x1="21" x2="21" y1="10.25" y2="13.75"/><circle class="avsft7bha"/><circle class="lrr9i7btz"/><circle class="z2h89r77a"/><line x1="7" x2="7" y1="7.75" y2="12"/><line x1="12" x2="12" y1="12" y2="16.25"/><line x1="17" x2="17" y1="7.75" y2="12"/></g>`,
		"fallback": "nodo:topology-bus",
	});
}

export default Component;
