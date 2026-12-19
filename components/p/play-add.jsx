import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciyv5-mdf.css';
import '../../css/e/ee7k38byb.css';
import '../../css/g/gjytu_k-s.css';
import '../../css/p/py0n0lbhr.css';
import '../../css/g/gb97g28mf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciyv5-mdf"/><path class="ee7k38byb"/><path class="gjytu_k-s"/><path class="py0n0lbhr"/><path class="gb97g28mf"/></g>`,
		"fallback": "fmicon:play-add",
	});
}

export default Component;
