import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/waoq5j9db.css';
import '../../css/h/hplyvw25f.css';
import '../../css/i/ic5niwbad.css';
import '../../css/u/u96o5-b7q.css';
import '../../css/o/om7c48-fn.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/g/g9c4ykb9u.css';
import '../../css/n/n6em9757o.css';
import '../../css/r/rb2y4xbps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="waoq5j9db"/><path class="hplyvw25f"/><path class="ic5niwbad"/><path class="u96o5-b7q"/><path class="om7c48-fn"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/><path class="g9c4ykb9u"/><path class="n6em9757o"/><path class="rb2y4xbps"/></g>`,
		"fallback": "kineticons:arrow-up-wide-narrow-duotone",
	});
}

export default Component;
