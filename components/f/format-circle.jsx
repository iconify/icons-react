import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oxcljcb8f.css';
import '../../css/z/z1nt6vqpr.css';
import '../../css/a/a65ahixxi.css';
import '../../css/l/ltihow8lj.css';
import '../../css/s/sicy-jbmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oxcljcb8f"/><path class="z1nt6vqpr"/><path class="a65ahixxi"/><path class="ltihow8lj"/><path class="sicy-jbmw"/></g>`,
		"fallback": "biskit:format-circle",
	});
}

export default Component;
