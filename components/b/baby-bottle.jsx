import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xm_owrb5y.css';
import '../../css/y/y9quj3cmg.css';
import '../../css/y/yzwzk_xya.css';
import '../../css/a/aqld_9bpd.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xm_owrb5y"/><path class="wm-shine y9quj3cmg"/><path class="wm-k yzwzk_xya"/><path class="aqld_9bpd wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:baby-bottle",
	});
}

export default Component;
