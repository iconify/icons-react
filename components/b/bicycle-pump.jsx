import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2uyzachn.css';
import '../../css/j/jqfuoubjj.css';
import '../../css/p/p-rf4eswd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7.5" x2="16.5" y1="3.5" y2="3.5"/><line x1="12" x2="12" y1="3.5" y2="7"/><rect class="f2uyzachn"/><rect class="jqfuoubjj"/><path class="p-rf4eswd"/><line x1="19" x2="19" y1="6" y2="8.5"/></g>`,
		"fallback": "nodo:bicycle-pump",
	});
}

export default Component;
