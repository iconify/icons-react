import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n97d7xeyd.css';
import '../../css/k/k7x5t9b-j.css';
import '../../css/u/ui4ew1bvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n97d7xeyd"/><path class="k7x5t9b-j"/><path class="ui4ew1bvn"/></g>`,
		"fallback": "biskit:call-remove",
	});
}

export default Component;
