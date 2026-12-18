import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s1_tlernm.css';
import '../../css/s/s368qvblr.css';
import '../../css/u/urc3cegrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s1_tlernm"/><circle class="s368qvblr"/><path class="urc3cegrj"/></g>`,
		"fallback": "nodo:autoplay",
	});
}

export default Component;
