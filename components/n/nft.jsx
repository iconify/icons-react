import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_nesabmu.css';
import '../../css/y/ynl_jlx0n.css';
import '../../css/e/eumsvp6nc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_nesabmu"/><path class="ynl_jlx0n"/><circle class="eumsvp6nc"/></g>`,
		"fallback": "nodo:nft",
	});
}

export default Component;
