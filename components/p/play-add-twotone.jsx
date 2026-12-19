import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/e/ee7k38byb.css';
import '../../css/g/gjytu_k-s.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/g/g7ln7zbsf.css';
import '../../css/t/tz7ehm0-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzssnlc-y"/><path class="ee7k38byb"/><path class="gjytu_k-s"/><g class="fj-6xh4wb"><path class="g7ln7zbsf"/><path class="tz7ehm0-s"/></g></g>`,
		"fallback": "fmicon:play-add-twotone",
	});
}

export default Component;
