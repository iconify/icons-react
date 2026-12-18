import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-007b-3c.css';
import '../../css/m/mmkvfr0jv.css';
import '../../css/q/qlrij29di.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t-007b-3c"/><path class="mmkvfr0jv"/><path class="qlrij29di"/><path class="v4apigl1r"/></g>`,
		"fallback": "biskit:receipt-edit",
	});
}

export default Component;
