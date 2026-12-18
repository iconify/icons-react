import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uofi0v9yo.css';
import '../../css/s/si_3j3yhf.css';
import '../../css/r/req5a35gz.css';
import '../../css/h/hd-mzrb2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uofi0v9yo"/><circle class="si_3j3yhf"/><circle class="req5a35gz"/><path class="hd-mzrb2a"/></g>`,
		"fallback": "nodo:reasoning",
	});
}

export default Component;
