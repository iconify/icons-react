import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/u/unf4wtu2b.css';
import '../../css/x/xuzv_kbdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="unf4wtu2b"/></g><path class="xuzv_kbdj"/></g>`,
		"fallback": "fmicon:box-2-twotone",
	});
}

export default Component;
