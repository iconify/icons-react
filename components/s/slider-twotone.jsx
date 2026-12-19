import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pm8y_ob7m.css';
import '../../css/l/l6pyfx4-o.css';
import '../../css/z/z6dpbvier.css';
import '../../css/z/zcn-u2bvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pm8y_ob7m"/><path class="l6pyfx4-o"/><path class="z6dpbvier"/><path class="zcn-u2bvi"/></g>`,
		"fallback": "fmicon:slider-twotone",
	});
}

export default Component;
