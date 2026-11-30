import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cct8u8y6o.css';
import '../../css/b/b92_qzb7s.css';
import '../../css/z/ziql97jnu.css';
import '../../css/r/rq0v_pbbn.css';
import '../../css/d/d_so2tz9a.css';
import '../../css/q/q1b4n_rbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cct8u8y6o"/><path class="b92_qzb7s"/><path class="ziql97jnu"/><path class="rq0v_pbbn"/><path class="d_so2tz9a"/><path class="q1b4n_rbe"/></g>`,
		"fallback": "kineticons:folder-sync-duotone",
	});
}

export default Component;
