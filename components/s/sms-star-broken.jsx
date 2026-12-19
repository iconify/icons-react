import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o_p31723c.css';
import '../../css/d/d4ej_5bat.css';
import '../../css/a/ajjk9tq7d.css';
import '../../css/x/xoyg-njdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o_p31723c"/><path class="d4ej_5bat"/><path class="ajjk9tq7d"/><path class="xoyg-njdj"/></g>`,
		"fallback": "fmicon:sms-star-broken",
	});
}

export default Component;
