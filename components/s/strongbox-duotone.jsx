import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/h/h9lfgtb6d.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/v/vn1egcc5k.css';
import '../../css/g/gvy55pjzy.css';
import '../../css/s/soffaydpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="h9lfgtb6d"/></g><path class="g7faa2bnd"/><path class="vn1egcc5k"/><path class="gvy55pjzy"/><path class="soffaydpb"/></g>`,
		"fallback": "fmicon:strongbox-duotone",
	});
}

export default Component;
