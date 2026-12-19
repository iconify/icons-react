import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/x/x4al5tbox.css';
import '../../css/i/ix4zsccoi.css';
import '../../css/u/utr-b0fml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><g class="x4al5tbox"><path class="ix4zsccoi"/><path class="utr-b0fml"/></g></g>`,
		"fallback": "fmicon:maximize-twotone",
	});
}

export default Component;
