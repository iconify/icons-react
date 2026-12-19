import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gva2hdjst.css';
import '../../css/u/u--aaubsj.css';
import '../../css/y/y4rkxjiry.css';
import '../../css/e/eai_mkb6v.css';
import '../../css/p/pg3ss2bfb.css';
import '../../css/y/y6nhsevee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gva2hdjst"/><path class="u--aaubsj"/><path class="y4rkxjiry"/></g><path class="eai_mkb6v"/><path class="pg3ss2bfb"/><path class="y6nhsevee"/></g>`,
		"fallback": "fmicon:link-duotone",
	});
}

export default Component;
