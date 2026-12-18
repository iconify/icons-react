import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nz-3qepfu.css';
import '../../css/n/n5qat5fno.css';
import '../../css/h/h9d075mgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nz-3qepfu"/><path class="n5qat5fno"/><rect class="h9d075mgd"/><line x1="3" x2="21" y1="14.75" y2="14.75"/></g>`,
		"fallback": "nodo:ballot-box",
	});
}

export default Component;
