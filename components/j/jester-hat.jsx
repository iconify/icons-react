import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fg902mkec.css';
import '../../css/f/f294_rbid.css';
import '../../css/n/nt07a6bti.css';
import '../../css/w/wrck1ebui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fg902mkec"/><circle class="f294_rbid"/><circle class="nt07a6bti"/><circle class="wrck1ebui"/></g>`,
		"fallback": "nodo:jester-hat",
	});
}

export default Component;
