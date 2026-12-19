import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbhcfcbsq.css';
import '../../css/p/p3e3bob_e.css';
import '../../css/l/lg69ake_a.css';
import '../../css/r/rsjw6-9_o.css';
import '../../css/v/v9q2p6bdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dbhcfcbsq"/><path class="p3e3bob_e"/><path class="lg69ake_a"/><path class="rsjw6-9_o"/><path class="v9q2p6bdx"/></g>`,
		"fallback": "fmicon:music-broken",
	});
}

export default Component;
