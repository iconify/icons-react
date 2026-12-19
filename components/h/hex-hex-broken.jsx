import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/y/y9a841bec.css';
import '../../css/t/txvzdv1jj.css';
import '../../css/j/jfotr4bzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="y9a841bec"/><path class="txvzdv1jj"/><path class="jfotr4bzv"/></g>`,
		"fallback": "fmicon:hex-hex-broken",
	});
}

export default Component;
