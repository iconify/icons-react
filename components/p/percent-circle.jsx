import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/b/btfg0oi0n.css';
import '../../css/a/adxa4pbcn.css';
import '../../css/a/a7x30-bpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="btfg0oi0n"/><path class="adxa4pbcn"/><path class="a7x30-bpi"/></g>`,
		"fallback": "biskit:percent-circle",
	});
}

export default Component;
