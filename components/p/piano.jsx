import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u7xkuikhc.css';
import '../../css/y/yvf8r34qc.css';
import '../../css/i/ig2rb-biw.css';
import '../../css/m/mrzdbhb5c.css';
import '../../css/w/w0fgute0l.css';
import '../../css/e/eaa22g_uu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u7xkuikhc"/><path class="yvf8r34qc"/><path class="ig2rb-biw"/><path class="mrzdbhb5c"/><path class="w0fgute0l"/><path class="eaa22g_uu"/></g>`,
		"fallback": "biskit:piano",
	});
}

export default Component;
