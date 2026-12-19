import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl6yonbzk.css';
import '../../css/g/gp_6r3pkm.css';
import '../../css/z/zp-qg9bpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kl6yonbzk"/><path class="gp_6r3pkm"/><path class="zp-qg9bpj"/></g>`,
		"fallback": "fmicon:forward-item-broken",
	});
}

export default Component;
