import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzap_cc5a.css';
import '../../css/c/ck2-_fsti.css';
import '../../css/a/asx3we98f.css';
import '../../css/f/f_l727bqa.css';
import '../../css/a/angtdybcc.css';
import '../../css/n/nk6tn3bmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzap_cc5a"/><circle class="ck2-_fsti"/><circle class="asx3we98f"/><circle class="f_l727bqa"/><circle class="angtdybcc"/><circle class="nk6tn3bmk"/></g>`,
		"fallback": "nodo:cookie",
	});
}

export default Component;
