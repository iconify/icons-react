import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9hytb0m.css';
import '../../css/h/h-9wn_bpx.css';
import '../../css/o/o-_ihhixb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae9hytb0m"/><circle class="h-9wn_bpx"/><path class="o-_ihhixb"/></g>`,
		"fallback": "nodo:accessibility-settings",
	});
}

export default Component;
