import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfqpp4buh.css';
import '../../css/y/y4u-o7bze.css';
import '../../css/d/d49t-hbnv.css';
import '../../css/s/sm3ztf2yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pfqpp4buh"/><circle class="y4u-o7bze"/><circle class="d49t-hbnv"/><path class="sm3ztf2yc"/></g>`,
		"fallback": "nodo:ai-assistant",
	});
}

export default Component;
