import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cwja6xb3w.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/z/z_89i4ujb.css';
import '../../css/m/mbf_x7brg.css';
import '../../css/c/cj5f1exoy.css';
import '../../css/a/aihk9ubmu.css';
import '../../css/t/t5m_yob1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cwja6xb3w"/><path class="wqk_u-fqd"/><path class="z_89i4ujb"/><path class="mbf_x7brg"/><path class="cj5f1exoy"/><path class="aihk9ubmu"/><path class="t5m_yob1r"/></g>`,
		"fallback": "biskit:global-search",
	});
}

export default Component;
