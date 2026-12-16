import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sy4khbbks.css';
import '../../css/l/l0fyihidx.css';
import '../../css/x/xx2xrjbho.css';
import '../../css/t/t0_feqm0o.css';
import '../../css/c/cw_7i4g8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="sy4khbbks"/><path class="l0fyihidx wm-shine"/><path class="wm-k xx2xrjbho"/><path class="t0_feqm0o wm-a"/><path class="cw_7i4g8i wm-deco"/></g>`,
		"fallback": "withicons-kawaii:send",
	});
}

export default Component;
