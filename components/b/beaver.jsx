import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sab1i7bdt.css';
import '../../css/h/hh_3_qdak.css';
import '../../css/p/p8s9glzxc.css';
import '../../css/l/l9-ays8qv.css';
import '../../css/q/qw7c_hb1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sab1i7bdt"/><path class="hh_3_qdak"/><circle class="p8s9glzxc"/><circle class="l9-ays8qv"/><path class="qw7c_hb1u"/></g>`,
		"fallback": "nodo:beaver",
	});
}

export default Component;
