import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9c_dra9w.css';
import '../../css/k/kzlhtmbrv.css';
import '../../css/g/g8bz68bzl.css';
import '../../css/x/xudvfsb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o9c_dra9w"/><rect class="kzlhtmbrv"/><rect class="g8bz68bzl"/><path class="xudvfsb2p"/></g>`,
		"fallback": "nodo:resistance-band",
	});
}

export default Component;
