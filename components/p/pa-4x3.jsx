import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/s/sv1dokbag.css';
import '../../css/t/tt_6b6y5h.css';
import '../../css/p/py-3bmi6s.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="sv1dokbag"/><path class="tt_6b6y5h"/><path class="py-3bmi6s"/>`,
		"fallback": "flag:pa-4x3",
	});
}

export default Component;
